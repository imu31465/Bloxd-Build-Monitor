export const id = 88;
export const ids = [87, 88];
export const modules = {
  43204: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      d: () => HY
    });
    const lY = "The world isn't loaded, so no blocks can be seen.",
      HY = "The world isn't loaded, so nothing in it can be seen."
  },
  42023: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      f: () => qY,
      h: () => fY,
      k: () => pY,
      m: () => yY,
      p: () => VY
    });
    var lY = bY(64),
      HY = bY(945);
    const vY = {
      frame: YY => {
        const QY = requestAnimationFrame((() => {
          YY()
        }));
        return () => {
          cancelAnimationFrame(QY)
        }
      },
      afterFrame: YY => {
        const QY = setTimeout(YY, 0);
        return () => {
          clearTimeout(QY)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class qY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HY.d,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = YY, this.page = QY, this.onHiddenMount = bY, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (YY(), () => {}) : (QY ? this.waiting.unshift(YY) : this.waiting.push(YY), this.schedule(), () => {
          const QY = this.waiting.indexOf(YY);
          QY >= 0 && (this.waiting.splice(QY, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(YY) {
        this.finishing = !0, this.allMounted.length = 0;
        const QY = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? YY() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(QY))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? QY() : this.page.afterFrame(QY)
      }
      whenAllMounted(YY) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (YY(), () => {}) : (this.allMounted.push(YY), () => {
          const QY = this.allMounted.indexOf(YY);
          QY >= 0 && this.allMounted.splice(QY, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const QY = performance.now();
        for (; this.waiting.length > 0 && YY() && (this.mountNext(), !(performance.now() - QY >= 30)););
      }
      mountWhile(YY) {
        for (; this.waiting.length > 0 && YY();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((YY => {
          this.cancelIdle = null, this.mountForTask((() => YY.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const YY = this.waiting.shift(),
          QY = !this.shown,
          bY = performance.now();
        try {
          YY()
        } finally {
          QY && this.onHiddenMount(performance.now() - bY), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const YY of this.allMounted.splice(0)) YY()
        }
      }
      stop() {
        var YY, QY, bY;
        null === (YY = this.cancelIdle) || void 0 === YY || YY.call(this), this.cancelIdle = null, null === (QY = this.cancelFrame) || void 0 === QY || QY.call(this), this.cancelFrame = null, null === (bY = this.cancelAfterFrame) || void 0 === bY || bY.call(this), this.cancelAfterFrame = null
      }
    }
    let BY = null;

    function VY(YY) {
      return BY = YY, () => {
        BY === YY && (BY = null)
      }
    }

    function yY() {
      var YY;
      null === (YY = BY) || void 0 === YY || YY.hurry()
    }

    function pY(YY) {
      null !== BY ? BY.finish(YY) : YY()
    }
    const ZY = (0, lY.createContext)(null);

    function fY(YY) {
      let {
        children: QY,
        first: bY = !1
      } = YY;
      const HY = (0, lY.useContext)(ZY),
        [vY, qY] = (0, lY.useState)(null === HY);
      return (0, lY.useEffect)((() => {
        if (!vY && null !== HY) return HY.request((() => {
          qY(!0)
        }), bY)
      }), [bY, vY, HY]), vY ? (0, lY.createElement)(lY.Fragment, null, QY) : null
    }
  },
  11968: (YY, QY, bY) => {
    function lY(YY, QY) {
      return 0 === YY.length ? 0 : YY[Math.min(YY.length - 1, Math.floor(QY * YY.length))]
    }

    function HY(YY) {
      return YY.toFixed(1)
    }
    bY.d(QY, {
      d: () => HY,
      e: () => lY
    })
  },
  38525: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      HY = {
        ...lY,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vY = {
        player: lY,
        store: HY,
        showcase: {
          ...HY,
          target: [0, 1.9, 0]
        }
      }
  },
  38074: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    const lY = new Set(["chunkBorders"])
  },
  41818: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      g: () => lY
    });
    const lY = 3,
      HY = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38520: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => yY
    });
    var lY = bY(2004),
      HY = bY(38525);

    function vY(YY) {
      var QY;
      return {
        ...HY.b.store,
        yaw: HY.b.store.yaw + (null !== (QY = lY.e[YY].previewYaw) && void 0 !== QY ? QY : 0)
      }
    }

    function qY(YY, QY) {
      YY instanceof Promise ? YY.then(QY).catch((YY => {
        console.error("Couldn't open the preview", YY)
      })) : QY(YY)
    }
    class BY {
      constructor(YY) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, qY(YY, (YY => {
          this.closed ? YY.close() : (this.opened = YY, null !== this.size && YY.resize(this.size.width, this.size.height), null !== this.view && YY.show(this.view))
        }))
      }
      show(YY) {
        var QY;
        this.view = YY, null === (QY = this.opened) || void 0 === QY || QY.show(YY)
      }
      resize(YY, QY) {
        var bY;
        this.size = {
          width: YY,
          height: QY
        }, null === (bY = this.opened) || void 0 === bY || bY.resize(YY, QY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    class VY {
      constructor(YY) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(YY).then((YY => YY.ready)), qY(YY, (YY => {
          if (this.closed) YY.close();
          else {
            this.opened = YY, null !== this.size && YY.resize(...this.size);
            for (const [QY, bY] of this.cosmetics) YY.setCosmetic(QY, bY);
            null !== this.armour && YY.setArmour(this.armour), this.still && YY.setStill(!0), this.parked && YY.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var YY, QY;
        return null !== (YY = null === (QY = this.opened) || void 0 === QY ? void 0 : QY.isReady()) && void 0 !== YY && YY
      }
      setCosmetic(YY, QY) {
        var bY;
        this.cosmetics.set(YY, QY), null === (bY = this.opened) || void 0 === bY || bY.setCosmetic(YY, QY)
      }
      setNametag(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setNametag(YY)
      }
      playEmote(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.playEmote(YY)
      }
      setArmour(YY) {
        var QY;
        this.armour = YY, null === (QY = this.opened) || void 0 === QY || QY.setArmour(YY)
      }
      setParked(YY) {
        var QY;
        this.parked = YY, null === (QY = this.opened) || void 0 === QY || QY.setParked(YY)
      }
      setStill(YY) {
        var QY;
        this.still = YY, null === (QY = this.opened) || void 0 === QY || QY.setStill(YY)
      }
      setOrbit(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setOrbit(YY)
      }
      resetCamera() {
        var YY;
        null === (YY = this.opened) || void 0 === YY || YY.resetCamera()
      }
      setZoom(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setZoom(YY)
      }
      async untilDrawn(YY) {
        var QY;
        await this.ready, await (null === (QY = this.opened) || void 0 === QY ? void 0 : QY.untilDrawn(YY))
      }
      resize() {
        for (var YY, QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        this.size = bY, null === (YY = this.opened) || void 0 === YY || YY.resize(...bY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    const yY = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(YY) {
        this.host = YY
      }
      setDefaultHost(YY) {
        this.makeDefault = YY
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(YY) {
        return new BY(this.current().openMob(YY))
      }
      openPet(YY) {
        return new BY(this.current().openPet(YY))
      }
      openMobLineup(YY) {
        return new BY(this.current().openMobLineup(YY))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(YY, QY) {
        return new VY(this.current().openCharacter(YY, QY))
      }
    }
  },
  43276: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      reportShaderPackCouldntRun: () => ZY,
      reportShaderPackFailedInGame: () => fY,
      reportShaderPackSession: () => CY
    });
    var lY = bY(720),
      HY = bY(898),
      vY = bY(1943),
      qY = bY(2345),
      BY = bY(1956),
      VY = bY(41448),
      yY = bY(1263),
      pY = bY(5470);

    function ZY(YY) {
      (0, qY.reportClientError)("matchmake_failed", YY, lY.l[lY.l.SHADER_PACK])
    }

    function fY() {
      ZY("shaderPack:failedToCompile"), pY.shaderPackPage.loadActivePreset().then((async YY => {
        if (null !== YY && void 0 !== YY && YY.presetCopy) {
          const {
            turnOffFailedPreset: QY
          } = await bY.e(175).then((() => bY(9465)));
          await QY(YY.presetCopy)
        }
      })).catch((YY => {
        console.error("Failed to turn off the shader pack preset", YY)
      }))
    }
    async function CY(YY, QY) {
      var bY;
      const lY = null === (bY = await pY.shaderPackPage.preload()) || void 0 === bY ? void 0 : bY.listing,
        qY = (0, VY.c)();
      lY && null !== qY && await BY.c.reportShaderPackSession(YY, {
        packId: lY.packId,
        sourceHash: lY.sourceHash,
        game: (0, vY.g)(QY, HY.B, "other"),
        playSessionId: qY,
        visitSessionId: (0, yY.getVisitSessionId)()
      })
    }
  },
  12228: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      f: () => qY,
      i: () => BY,
      k: () => vY
    });
    let lY = Promise.resolve(),
      HY = !1;

    function vY(YY) {
      lY = YY, HY = !1;
      const QY = () => {
        lY === YY && (HY = !1)
      };
      YY.then(QY, QY)
    }

    function qY() {
      return lY
    }

    function BY() {
      HY = !0
    }

    function VY() {
      return HY
    }
  },
  41461: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      g: () => qY,
      i: () => VY,
      m: () => yY
    });
    let lY = 0;
    const HY = new Set;

    function vY() {
      for (const YY of [...HY]) YY()
    }

    function qY(YY) {
      let QY = !0;
      lY++, 1 === lY && vY();
      const bY = () => {
        QY && (QY = !1, null === YY || void 0 === YY || YY.removeEventListener("abort", bY), lY--, 0 === lY && vY())
      };
      return null !== YY && void 0 !== YY && YY.aborted ? bY() : null === YY || void 0 === YY || YY.addEventListener("abort", bY, {
        once: !0
      }), bY
    }

    function BY(YY, QY) {
      const bY = qY(QY);
      return YY.then(bY, bY), YY
    }

    function VY() {
      return lY > 0
    }

    function yY(YY) {
      return HY.add(YY), () => {
        HY.delete(YY)
      }
    }
  },
  41454: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      f: () => qY,
      h: () => VY
    });
    var lY = bY(41461);
    let HY = 0;
    const vY = new Set;

    function qY(YY) {
      HY++;
      const QY = (0, lY.g)(),
        bY = () => {
          if (QY(), HY--, 0 === HY)
            for (const YY of [...vY]) YY()
        };
      return YY.then(bY, bY), YY
    }

    function BY() {
      return HY > 0
    }

    function VY(YY) {
      return new Promise((QY => {
        let bY = !1;
        const lY = () => {
            bY || (bY = !0, clearTimeout(qY), vY.delete(lY), setTimeout(QY, 0))
          },
          qY = setTimeout(lY, YY);
        0 !== HY ? vY.add(lY) : lY()
      }))
    }
  },
  41431: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      e: () => vY
    });
    const lY = 2;

    function HY(YY) {
      var QY;
      return !0 !== (null === YY || void 0 === YY ? void 0 : YY.saveData) && !/2g$/.test(null !== (QY = null === YY || void 0 === YY ? void 0 : YY.effectiveType) && void 0 !== QY ? QY : "")
    }

    function vY() {
      return HY(navigator.connection)
    }

    function qY(YY) {
      return function(YY, QY, bY) {
        return void 0 !== YY && HY(YY) && "cellular" !== YY.type && (bY || void 0 !== QY && QY > 0 && QY <= lY)
      }(navigator.connection, navigator.hardwareConcurrency, YY)
    }
  },
  9594: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => HY
    });
    let lY = null;

    function HY(YY) {
      lY = YY
    }

    function vY(YY) {
      return null !== lY && lY(YY)
    }
  },
  43278: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      g: () => pY
    });
    var lY = bY(912),
      HY = bY(2421),
      vY = bY(1538),
      qY = bY(12170);
    const BY = [250, 500, 1e3, 2e3, 1250],
      VY = 406;

    function yY(YY) {
      if ("object" !== typeof YY || null === YY) return !1;
      const {
        code: QY,
        message: bY
      } = YY, HY = lY.e.duplicateLobbyNameError;
      return (QY === HY.code || QY === VY) && (bY === HY.text || bY === HY.text + lY.h)
    }
    async function pY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HY.b;
      for (let HY = 0;; HY++) {
        let qY;
        (0, vY.p)(QY);
        try {
          return await YY()
        } catch (lY) {
          if (qY = BY[HY], void 0 === qY || !yY(lY)) throw lY
        }
        await bY(qY, QY)
      }
    }
    const ZY = new Set([lY.e.duplicateLobbyNameError.code, lY.e.lobbyCantBeCreated.code, lY.e.roomDisposedEarlyError.code, lY.e.roomDisposedLateError.code, lY.e.serverRoomLimitReached.code]);

    function fY(YY) {
      if (yY(YY)) return !0;
      const QY = (0, qY.j)(YY);
      return "number" === typeof QY && ZY.has(QY)
    }
  },
  12164: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => yY,
      f: () => VY
    });
    var lY = bY(446);

    function HY(YY) {
      if (!YY.startsWith("{")) return YY;
      let QY;
      try {
        QY = JSON.parse(YY)
      } catch {
        return YY
      }
      return function(YY) {
        if (null === (0, lY._d)(YY)) return !1;
        const {
          params: QY
        } = YY;
        return void 0 === QY || "object" === typeof QY && null !== QY && Object.values(QY).every((YY => "string" === typeof YY))
      }(QY) ? QY : YY
    }
    var vY = bY(1517),
      qY = bY(1561);

    function BY(YY) {
      return (0, vY.w)(qY.g.get().getCurrentLanguageCode(), YY.translationKey, YY.params)
    }

    function VY(YY) {
      const QY = HY(YY);
      return "string" === typeof QY ? QY : BY(QY)
    }

    function yY(YY) {
      const QY = HY(YY);
      return "string" === typeof QY ? QY : BY({
        translationKey: "moderation:kicked",
        params: {
          reason: BY(QY)
        }
      })
    }
  },
  41439: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => PY,
      g: () => rY
    });
    var lY = bY(753),
      HY = bY(139),
      vY = bY(1048),
      qY = bY(745),
      BY = bY(3833),
      VY = bY(446),
      yY = bY(760),
      pY = bY(2393),
      ZY = bY(1649),
      fY = bY(6655),
      CY = bY(105),
      oY = bY(802),
      FY = bY(2297),
      xY = bY(781),
      KY = bY(41448),
      eY = bY(29),
      DY = bY(1263),
      GY = bY(2113),
      AY = bY(1052),
      LY = bY(41041),
      mY = bY(1765);

    function PY() {
      var YY, QY;
      return [...null !== (YY = navigator.languages) && void 0 !== YY ? YY : [null !== (QY = navigator.language) && void 0 !== QY ? QY : "none"], "En-GB"]
    }

    function rY(YY, QY, bY, rY, jY) {
      const cY = (0, lY.m)(QY) ? (0, lY.x)(QY) : null,
        hY = YY.isLoggedIn() && void 0 !== (0, HY.e)(vY.n, oY.siteUsed) ? (0, AY.f)() : null,
        {
          review: wY
        } = (0, mY.e)(),
        dY = {
          cookies: (0, FY.getAllCookiesForGameNameWithVariation)(QY),
          isMobile: (0, CY.isMobile)(),
          isUsingCustomGameTexturePack: null !== cY && jY(cY),
          generalCookies: {
            joinDiscord: !!eY.k.getItem("DiscordPressed"),
            newGo: fY.c,
            ...(0, GY.g)(YY.getMetricsCookies()),
            trafficCode: rY,
            compliance: CY.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, CY.getBrowserName)(),
            version: (0, CY.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, CY.getPlatformType)(),
            deviceType: (0, xY.c)()
          },
          isLoggedIn: YY.isLoggedIn(),
          lobbyName: bY,
          languages: PY(),
          version: qY.e,
          siteUsed: oY.siteUsed,
          subsiteUsed: oY.subsiteUsed,
          playSessionId: (0, KY.i)(QY),
          visitSessionId: (0, DY.getVisitSessionId)(),
          clientReason: pY.p.reason,
          budgetBasis: (0, LY.j)(),
          utcOffsetMinutes: (0, BY.j)(),
          ...null !== ZY.n && {
            diagClaim: ZY.n.claimId
          },
          ...null !== hY && {
            webGpuLoss: hY
          },
          ...null !== wY && {
            review: wY
          }
        };
      return null !== cY && (0, VY.Mc)(cY) ? (dY.lobbyName = (0, lY.i)(cY, (0, lY.w)(QY), bY), {
        roomName: `classic_${yY.h}`,
        joinOptions: dY
      }) : {
        roomName: QY,
        joinOptions: dY
      }
    }
  },
  11963: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => HY
    });
    let lY = null;

    function HY() {
      lY = performance.now()
    }

    function vY() {
      return lY
    }
  },
  38229: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => vY,
      h: () => qY
    });
    var lY = bY(38006);
    let HY = null;

    function vY(YY) {
      HY = null === YY ? null : {
        ...YY
      }
    }

    function qY(YY) {
      return null === HY ? YY : {
        horizontal: Math.min(YY.horizontal, HY.horizontal),
        vertical: Math.min(YY.vertical, HY.vertical)
      }
    }

    function BY(YY) {
      const [QY, bY] = (0, lY.d)(YY);
      return null === HY ? [QY, bY] : [Math.max(YY[0], Math.min(QY, HY.horizontal)), Math.max(YY[1], Math.min(bY, HY.vertical))]
    }
  },
  43296: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => sY,
      C: () => zY,
      b: () => MY,
      c: () => EY,
      d: () => cY,
      e: () => aY,
      f: () => hY,
      i: () => jY,
      j: () => tY,
      l: () => gY,
      o: () => uY,
      p: () => iY,
      r: () => RY,
      s: () => WY,
      t: () => dY,
      v: () => OY,
      w: () => wY,
      z: () => nY
    });
    var lY = bY(1843),
      HY = bY(18),
      vY = bY(1626),
      qY = bY(4127),
      BY = bY(7484),
      VY = bY(7443),
      yY = bY(6093);
    let pY, ZY = !1,
      fY = !1,
      CY = !1,
      oY = !1;
    const FY = 1300,
      xY = 3e3;
    let KY = 0,
      eY = !1,
      DY = !1,
      GY = 0;
    const AY = 2;
    let LY = !1,
      mY = !1;
    const PY = new Set,
      rY = new Set;

    function jY() {
      return ZY
    }

    function cY() {
      return DY
    }

    function hY() {
      return mY
    }

    function wY() {
      return (0, vY.x)() && !mY
    }

    function dY(YY) {
      let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (YY !== mY) {
        mY = YY;
        for (const YY of [...rY]) YY(mY);
        QY && sY()
      }
    }

    function gY(YY) {
      return rY.add(YY), () => {
        rY.delete(YY)
      }
    }

    function zY() {
      (0, BY.f)(qY.x.Menu, (0, vY.x)() ? 0 : qY.x.Menu)
    }

    function iY() {
      DY = !1, GY = 0, zY(), sY()
    }

    function uY(YY) {
      return PY.add(YY), () => {
        PY.delete(YY)
      }
    }

    function OY(YY) {
      fY = !1, YY !== ZY && (ZY = YY, oY = !1, clearTimeout(pY), CY = !ZY && LY, ZY ? (eY = !1, DY = !1, GY = 0) : wY() && !LY && (DY = !0), LY = !1, ZY && !wY() && TY(), SY(), CY && sY())
    }

    function WY(YY) {
      YY !== eY && (eY = YY, YY || sY())
    }

    function tY() {
      fY = !1, oY || !0 !== (0, yY.e)() || (oY = !0, clearTimeout(pY), pY = setTimeout(UY, FY))
    }

    function EY() {
      return (!fY || performance.now() - KY > xY) && (fY = (0, VY.H)().lockPointer(), KY = performance.now()), fY
    }

    function UY() {
      NY() && IY() && EY()
    }

    function NY() {
      return wY() && !ZY && !eY && !(0, lY.k)()
    }

    function IY() {
      return CY && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, yY.c)()
    }

    function sY() {
      wY() ? NY() && !DY && IY() && EY() : ZY && !LY && TY()
    }

    function nY() {
      DY ? (0, yY.d)() ? XY() : GY = AY : sY()
    }

    function MY() {
      GY > 0 && 0 === --GY && XY()
    }

    function aY() {
      GY = 0
    }

    function XY() {
      NY() && !0 === (0, yY.e)() && EY()
    }

    function TY() {
      LY = !0, (0, VY.H)().unlockPointer()
    }

    function RY() {
      fY = !1, CY = !1, oY = !1, clearTimeout(pY), eY = !1, DY = !1, GY = 0, LY = !1;
      const YY = ZY;
      ZY = !1, YY && SY()
    }

    function SY() {
      for (const YY of [...PY]) YY(ZY);
      HY.n.Rp("pointerLockUpdate", ZY)
    }
  },
  42157: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => fY,
      f: () => BY,
      h: () => ZY,
      i: () => yY,
      l: () => qY,
      o: () => pY,
      p: () => VY
    });
    let lY = null,
      HY = null,
      vY = null;

    function qY(YY) {
      lY = YY
    }

    function BY() {
      return lY
    }

    function VY(YY) {
      HY = YY
    }

    function yY() {
      return HY
    }

    function pY(YY) {
      vY = YY
    }

    function ZY() {
      return vY
    }

    function fY() {
      var YY, QY;
      return !0 === (null === (YY = HY) || void 0 === YY || null === (QY = YY.currentViewer) || void 0 === QY ? void 0 : QY.inPlayback)
    }
  },
  7443: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => cY,
      B: () => hY,
      D: () => eY,
      G: () => qY,
      H: () => BY,
      L: () => rY,
      c: () => PY,
      d: () => GY,
      e: () => dY,
      i: () => wY,
      k: () => KY,
      m: () => LY,
      p: () => DY,
      t: () => AY,
      x: () => jY
    });
    var lY = bY(7450);
    const HY = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let vY = HY;

    function qY(YY) {
      vY = null !== YY && void 0 !== YY ? YY : HY
    }

    function BY() {
      return vY
    }
    const VY = new Set,
      yY = new Set;
    let pY = -1;
    const ZY = new Set,
      fY = new Set;
    let CY = 0,
      oY = 0;
    const FY = new Set,
      xY = new Set;

    function KY(YY) {
      return VY.add(YY), () => {
        VY.delete(YY)
      }
    }

    function eY(YY, QY) {
      for (const lY of VY) try {
        lY(YY)
      } catch (bY) {
        QY(bY)
      }
    }

    function DY(YY) {
      return yY.add(YY), () => {
        yY.delete(YY)
      }
    }

    function GY(YY, QY) {
      const bY = pY < 0 ? 0 : YY - pY;
      pY = YY;
      for (const HY of yY) try {
        HY(bY)
      } catch (lY) {
        QY(lY)
      }
    }

    function AY(YY) {
      return ZY.add(YY), () => {
        ZY.delete(YY)
      }
    }

    function LY(YY) {
      return fY.add(YY), () => {
        fY.delete(YY)
      }
    }
    let mY = 0;

    function PY(YY) {
      mY += YY
    }

    function rY() {
      const YY = mY;
      return mY = 0, YY
    }

    function jY(YY) {
      return FY.add(YY), () => {
        FY.delete(YY)
      }
    }

    function cY(YY) {
      return xY.add(YY), () => {
        xY.delete(YY)
      }
    }

    function hY() {
      CY = 0, oY = 0, pY = -1
    }

    function wY(YY, QY) {
      if ("paced" === YY) return oY += QY, null;
      if ("drawn" !== YY && "skipped" !== YY) return null;
      const bY = QY + oY;
      return oY = 0, bY
    }

    function dY(YY, QY, bY, HY) {
      const vY = (0, lY.i)(QY),
        qY = YY > 0 ? performance.now() : 0;
      for (let lY = 0; lY < YY; lY++)
        for (const YY of FY) try {
          YY()
        } catch (BY) {
          HY(BY)
        }
      if (YY > 0 && PY(performance.now() - qY), null !== bY) {
        for (const YY of ZY) try {
          YY(bY)
        } catch (BY) {
          HY(BY)
        }
        CY += bY
      }
      if ("drawn" === QY) {
        const YY = CY;
        CY = 0;
        for (const QY of fY) try {
          QY(YY)
        } catch (BY) {
          HY(BY)
        }
      }
      for (const lY of xY) try {
        lY(YY, vY)
      } catch (BY) {
        HY(BY)
      }
    }
  },
  43195: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY
    });
    var lY = bY(43204),
      HY = bY(41818);

    function vY(YY) {
      return {
        current: () => YY,
        watch: () => () => {}
      }
    }

    function qY() {}
    const BY = Object.freeze([0, 0, 0]),
      VY = {
        states: {
          health: vY({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: vY({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: vY({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: vY({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: vY({}),
          creativeVisibility: vY({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: vY(null),
          heldItemAim: vY({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: vY(!1),
          gliderBoostFuel: vY(0),
          flight: vY({
            canFly: !1,
            flying: !1
          }),
          crafting: vY({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: vY({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: vY({}),
          fullInventory: vY(!1),
          crosshairTarget: vY({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: vY(!0),
          freeCamera: vY({
            allowed: !1,
            movesFly: !1
          }),
          replay: vY(null),
          replayEdits: vY(null),
          replayRecorder: vY(HY.e),
          replayVideoExporting: vY(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: qY,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: qY,
          setInventoryOpen: qY,
          changeIronChestPasskey: qY,
          dragReplayCamera: qY,
          applyTemporaryThirdPerson: qY,
          holdEmoteWheel: qY,
          recordFlyingMiddleText: qY,
          focusCrafting: qY,
          craftRecipe: () => ({
            hB: 0,
            eq: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: qY,
          setShopOpen: qY,
          buyShopItem: qY,
          saveBedwarsQuickBuy: qY,
          lobbyManage: qY,
          sendChatMessage: () => !1,
          ignorePlayer: qY,
          reportPlayer: qY,
          reportWorldCodeChat: qY,
          requestDiscordReportKey: qY,
          reportLobbyOrGame: qY,
          playEmote: qY,
          updateMyCosmetic: qY,
          writeOnBoard: qY,
          writeBook: qY,
          writeNameTag: qY,
          setCustomLobbyBlock: qY,
          openIronChest: qY,
          sendCodeCollab: qY,
          clickCodeBlock: qY,
          bindCustomButtonKeys: qY,
          pressCustomButton: qY,
          moveReplayFreecam: qY,
          holdReplayFreecamVertical: qY,
          respawn: qY,
          wakeUp: qY,
          requestLeaderboard: qY,
          completeTask: qY,
          setServerCookie: qY,
          achievementRequest: qY,
          answerUiRequest: qY,
          chooseRewardedAd: qY,
          setCameraZoom: qY,
          setFreeCameraMovesFly: qY,
          setBlockHighlight: qY,
          setCrosshairInteractPrompt: qY,
          setLookSensitivity: qY,
          replayAction: qY,
          setReplayPlaying: qY,
          seekReplay: qY,
          setReplayCameraMode: qY,
          syncReplayCameraMode: qY,
          setReplayCameraKeyframe: qY,
          moveReplayCameraKeyframe: qY,
          deleteReplayCameraKeyframes: qY,
          setReplayPlaybackMark: qY,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: qY,
          exportReplayVideo: qY,
          toggleRecording: qY,
          saveClip: qY,
          setRecorderPrefs: qY,
          setReplayViewerOpen: qY
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => lY.c,
          worldCodeAiGameState: () => lY.d
        },
        lookups: {
          localPos: () => BY,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  7479: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => vY,
      g: () => qY,
      h: () => lY,
      j: () => BY
    });
    const lY = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      HY = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      vY = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      qY = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      BY = [16]
  },
  43211: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => vY,
      i: () => HY
    });
    let lY = null;

    function HY(YY) {
      lY = YY
    }

    function vY(YY) {
      lY === YY && (lY = null)
    }

    function qY() {
      var YY;
      null === (YY = lY) || void 0 === YY || YY()
    }
  },
  43068: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(4127),
      HY = bY(4133);

    function vY() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function qY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vY;
      (0, HY.q)(lY.i.PointerLock, lY.l.Releasing, 0, 0, 0), YY()
    }
  },
  41691: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CY,
      i: () => fY,
      j: () => FY,
      m: () => GY,
      o: () => ZY
    });
    var lY = bY(16),
      HY = bY(4127),
      vY = bY(4133),
      qY = bY(4139),
      BY = bY(4293),
      VY = bY(18);
    let yY = !1;
    const pY = [0, 0];

    function ZY(YY, QY) {
      if (yY = 0 !== YY || 0 !== QY, (0, qY.d)() && yY) return !1;
      const bY = (0, vY.q)(HY.i.Joystick, 0, YY, QY, 0);
      return bY && (pY[0] = YY, pY[1] = QY), bY
    }

    function fY() {
      return yY
    }
    const CY = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function oY(YY) {
      return YY.classList.contains("TouchKeyHit") && xY() ? null : YY.firstElementChild
    }

    function FY(YY) {
      return YY.classList.contains("TouchKeyHit") && !YY.classList.contains("CanvasZone") ? {
        whole: !xY(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: KY(oY(YY))
      }
    }

    function xY() {
      return document.documentElement.classList.contains(BY.m)
    }

    function KY(YY) {
      return !(YY instanceof HTMLElement) || YY.offsetWidth <= 0 || YY.offsetHeight <= 0 ? null : {
        width: YY.offsetWidth,
        height: YY.offsetHeight
      }
    }

    function eY(YY, QY) {
      const bY = YY => Math.min(65535, Math.round(4 * YY));
      return (bY(YY) | bY(QY) << 16) >>> 0
    }

    function DY(YY) {
      return {
        x: YY.left + YY.width / 2,
        y: YY.top + YY.height / 2,
        radius: Math.min(YY.width, YY.height) / 2
      }
    }
    const GY = new class {
      constructor(YY) {
        this.write = YY, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        QY ? this.elements.set(YY, {
          element: QY,
          hidden: bY
        }) : this.elements.delete(YY), this.measureOne(YY)
      }
      measure() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = YY.left, this.canvasTop = YY.top;
        for (const QY of this.elements.keys()) this.measureOne(QY)
      }
      hitZone(YY, QY) {
        let bY = null,
          lY = 1;
        for (const HY of this.elements.keys()) {
          const vY = this.shown(HY);
          if (!vY) continue;
          const {
            rect: qY,
            element: BY
          } = vY, VY = DY(qY), yY = Math.max(0, qY.width / 2 - VY.radius), pY = Math.max(0, qY.height / 2 - VY.radius), ZY = Math.max(0, Math.abs(YY - VY.x) - yY), fY = Math.max(0, Math.abs(QY - VY.y) - pY), CY = BY.firstElementChild;
          let FY = Math.hypot(ZY, fY) / VY.radius;
          const xY = KY(oY(BY));
          xY && (FY = Math.min(FY, Math.max(2 * Math.abs(YY - VY.x) / xY.width, 2 * Math.abs(QY - VY.y) / xY.height))), FY < lY && (bY = {
            code: HY,
            element: BY,
            key: CY,
            ...VY
          }, lY = FY)
        }
        return bY
      }
      measureOne(YY) {
        const QY = this.shown(YY);
        if (!QY) return void this.write(HY.i.TouchZone, YY, 0, 0, 0);
        const {
          rect: bY,
          element: lY
        } = QY, vY = DY(bY);
        this.write(HY.i.TouchZone, YY, vY.x - this.canvasLeft, vY.y - this.canvasTop, eY(bY.width, bY.height));
        const qY = KY(oY(lY));
        this.write(HY.i.TouchZone, 256 | YY, 0, 0, qY ? eY(qY.width, qY.height) : 0)
      }
      shown(YY) {
        const QY = this.elements.get(YY),
          bY = lY.d.get("worldPanelHud");
        if (!QY || QY.hidden || "none" === bY) return null;
        const HY = QY.element.getBoundingClientRect();
        return HY.width <= 0 || HY.height <= 0 ? null : {
          rect: HY,
          element: QY.element
        }
      }
    }(vY.q);
    (0, VY.p)(BY.f, (() => {
      GY.measure()
    }))
  },
  7484: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => qY,
      f: () => yY
    });
    var lY = bY(4127),
      HY = bY(4133);
    const vY = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function qY(YY) {
      return YY instanceof HTMLElement && (!!(YY.isContentEditable || YY instanceof HTMLTextAreaElement || YY instanceof HTMLSelectElement) || YY instanceof HTMLInputElement && !vY.has(YY.type))
    }

    function BY(YY) {
      let QY = null;
      const bY = bY => {
          const HY = qY(bY);
          HY !== QY && (QY = HY, YY(lY.i.UiCapture, lY.x.Keyboard, 0, 0, HY ? lY.x.Keyboard : 0))
        },
        HY = YY => {
          bY(YY.target)
        },
        vY = YY => {
          bY(YY.relatedTarget)
        },
        BY = () => {
          bY(document.activeElement)
        },
        VY = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", HY, VY), document.addEventListener("focusout", vY, VY), document.addEventListener("keydown", BY, VY), bY(document.activeElement), () => {
        document.removeEventListener("focusin", HY, VY), document.removeEventListener("focusout", vY, VY), document.removeEventListener("keydown", BY, VY)
      }
    }
    const VY = new Map;

    function yY(YY, QY) {
      var bY;
      let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      VY.set(lY, (null !== (bY = VY.get(lY)) && void 0 !== bY ? bY : 0) & ~YY | QY & YY);
      let vY = 0;
      for (const HY of VY.values()) vY |= HY;
      return (0, HY.x)(YY, vY & YY)
    }
  },
  43282: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => KY,
      f: () => eY
    });
    var lY = bY(43286),
      HY = bY(2274),
      vY = bY(912),
      qY = bY(2235),
      BY = bY(2387),
      VY = bY(1521),
      yY = bY(802),
      pY = bY(1447);
    async function ZY(YY, QY) {
      const {
        "3PSIDMCPP": bY
      } = await (0, pY.postJsonWithMetricsCookiesAndJsonResponse)(`${VY.clientSideServerUrls.indexUrl}/index/app-attestation`, QY, {
        retries: 0
      }, YY.getMetricsCookies());
      YY.setAppAttestedAuthJwt(bY)
    }
    async function fY(YY) {
      if ("mobileAndroid" === yY.siteUsed && await async function(YY) {
          try {
            return await ZY(YY, {
              trafficCode: await YY.getTrafficCode()
            }), !0
          } catch (QY) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", QY), !1
          }
        }(YY)) return !0;
      try {
        const {
          token: QY
        } = await (0, BY.e)();
        return await ZY(YY, {
          appCheckToken: QY
        }), !0
      } catch (QY) {
        return QY instanceof HY.e && "failed" === QY.code ? (console.warn("The app couldn't get an App Check token:", QY), YY.markAppAttestationTried()) : console.error("Failed to attest the app:", QY), !1
      }
    }
    async function CY(YY, QY) {
      return function(YY) {
        return "object" === typeof YY && null !== YY && YY.code === vY.e.VpnIp.code
      }(QY) && function(YY) {
        return qY.appBridge.supports("appCheck") && YY.isLoggedIn() && !YY.hasTriedAppAttestation()
      }(YY) && await fY(YY)
    }
    var oY = bY(41439),
      FY = bY(40987),
      xY = bY(41146);
    const KY = lY.d.timeForPlayerToConnect - 1e4;
    async function eY(YY, QY, bY, lY) {
      let HY;
      try {
        HY = await YY.getTrafficCode()
      } catch (pY) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", pY), new xY.u(pY)
      }
      const {
        gameNameWithVariation: vY,
        lobbyName: qY
      } = QY, BY = () => {
        const QY = (0, oY.g)(YY, vY, qY, HY, (YY => {
          var QY;
          return null !== (QY = null === bY || void 0 === bY ? void 0 : bY.isUsingCustomGameTexturePack(YY)) && void 0 !== QY && QY
        }));
        QY.joinOptions.wasmClient = !0;
        const BY = (0, FY.M)();
        return null !== BY && (QY.joinOptions.renderBackend = BY), QY.joinOptions.joinAdHold = lY, QY
      }, {
        roomName: VY,
        joinOptions: yY
      } = BY();
      return {
        endpoint: QY.endpoint,
        roomName: VY,
        joinOptions: yY,
        session: {
          gameNameWithVariation: vY,
          lobbyName: qY,
          playerDbId: YY.whamm
        },
        optionsAfterRefusal: async QY => await CY(YY, QY) ? BY().joinOptions : null
      }
    }
  },
  7679: (YY, QY, bY) => {
    function lY(YY, QY) {
      return qY(YY, QY)
    }

    function HY(YY, QY) {
      return qY(vY(YY), vY(QY))
    }

    function vY(YY) {
      var QY, bY, lY, HY, vY;
      return {
        textureOverrides: null !== (QY = YY.textureOverrides) && void 0 !== QY ? QY : {},
        modelOverrides: null !== (bY = YY.modelOverrides) && void 0 !== bY ? bY : {},
        skyBoxes: null !== (lY = YY.skyBoxes) && void 0 !== lY ? lY : {},
        customCss: null !== (HY = YY.customCss) && void 0 !== HY ? HY : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vY = YY.animations) && void 0 !== vY ? vY : {}
      }
    }

    function qY(YY, QY) {
      if (YY === QY) return !0;
      if ("object" !== typeof YY || "object" !== typeof QY || null === YY || null === QY || Array.isArray(YY) !== Array.isArray(QY)) return !1;
      const bY = YY,
        lY = QY,
        HY = Object.keys(bY);
      return HY.length === Object.keys(lY).length && HY.every((YY => Object.prototype.hasOwnProperty.call(lY, YY) && qY(bY[YY], lY[YY])))
    }
    bY.d(QY, {
      d: () => HY,
      h: () => lY
    })
  },
  43329: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => LY,
      g: () => GY,
      h: () => FY,
      k: () => oY
    });
    var lY = bY(2421),
      HY = bY(1538),
      vY = bY(43278),
      qY = bY(9267),
      BY = bY(41156),
      VY = bY(41146);
    const yY = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      pY = 3,
      ZY = [500, 1500];

    function fY(YY) {
      const QY = new URL(YY);
      return {
        secure: "https:" === QY.protocol || "wss:" === QY.protocol,
        host: QY.host,
        pathname: QY.pathname.replace(/\/+$/, ""),
        search: QY.searchParams.toString()
      }
    }

    function CY(YY, QY, bY) {
      const {
        secure: lY,
        host: HY,
        pathname: vY,
        search: qY
      } = fY(YY);
      return `${lY?"https":"http"}://${HY}${vY}/matchmake/${QY}/${encodeURIComponent(bY)}${qY?`?${qY}`:""}`
    }

    function oY(YY, QY) {
      var bY;
      const lY = null !== (bY = QY.protocol) && void 0 !== bY ? bY : "ws";
      if ("ws" !== lY) throw new Error(`seat reservation asks for the ${lY} transport`);
      const {
        secure: HY,
        host: vY,
        pathname: qY,
        search: BY
      } = fY(YY), VY = new URLSearchParams(BY);
      VY.append("sessionId", QY.sessionId), QY.reconnectionToken && VY.append("reconnectionToken", QY.reconnectionToken);
      return `${HY?"wss":"ws"}://${QY.room.publicAddress||`${vY}${qY}`}/${QY.room.processId}/${QY.room.roomId}?${VY.toString()}`
    }
    async function FY(YY, QY, bY) {
      var BY;
      let yY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const fY = null !== (BY = yY.sleep) && void 0 !== BY ? BY : lY.b,
        oY = new HY.d(yY.signal),
        FY = new qY.c((() => {
          (0, HY.g)(oY.controller, new qY.d("seat"))
        })),
        {
          signal: DY
        } = oY;
      try {
        const lY = await (0, vY.g)((() => async function(YY, QY, bY, lY) {
          var vY;
          const {
            signal: qY,
            sleep: BY
          } = lY, yY = CY(YY, "joinOrCreate", QY), fY = JSON.stringify(bY);
          let oY = null;
          for (let CY = 0; CY < pY; CY++) {
            var FY;
            if (CY > 0) await BY(null !== (FY = ZY[CY - 1]) && void 0 !== FY ? FY : 1500, qY);
            let YY;
            (0, HY.p)(qY);
            try {
              YY = await KY(yY, fY, lY)
            } catch (DY) {
              (0, HY.p)(qY), oY = xY(DY);
              continue
            }
            const {
              response: QY,
              answer: bY,
              refusal: vY,
              lost: pY
            } = YY;
            if (null === pY) {
              if (null !== vY) throw eY(vY, bY);
              if (QY.ok && null !== bY && mY(bY)) return bY;
              oY = new VY.q(`seat request answered HTTP ${QY.status}${null===bY?" without JSON":" without a seat"}`, !1, void 0, QY.status)
            } else oY = xY(pY.error)
          }
          throw null !== (vY = oY) && void 0 !== vY ? vY : new VY.q("seat request made no attempt", !1)
        }(YY, QY, bY, {
          ...yY,
          signal: DY,
          sleep: fY
        })), DY, fY);
        return FY.answered(), lY
      } finally {
        FY.stop(), oY.unfollow()
      }
    }

    function xY(YY) {
      return new VY.q(YY instanceof Error ? YY.message : String(YY), !0, YY)
    }
    async function KY(YY, QY, bY) {
      var lY;
      const {
        signal: vY
      } = bY, qY = null !== (lY = bY.fetch) && void 0 !== lY ? lY : fetch, BY = await qY(YY, {
        method: "POST",
        headers: {
          ...yY,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: QY,
        credentials: "include",
        signal: vY
      }), {
        answer: VY,
        lost: pY
      } = await async function(YY) {
        try {
          const QY = await YY.json();
          return {
            answer: "object" === typeof QY && null !== QY ? QY : null,
            lost: null
          }
        } catch (QY) {
          return {
            answer: null,
            lost: QY instanceof SyntaxError ? null : {
              error: QY
            }
          }
        }
      }(BY), ZY = null !== VY && "string" === typeof VY.error ? VY.error : null;
      var fY;
      null !== ZY && (null === (fY = bY.onRefusal) || void 0 === fY || fY.call(bY));
      return (0, HY.p)(vY), {
        response: BY,
        answer: VY,
        refusal: ZY,
        lost: pY
      }
    }

    function eY(YY, QY) {
      return new VY.h(YY, "number" === typeof(null === QY || void 0 === QY ? void 0 : QY.code) ? QY.code : 0, (0, BY.m)(YY).text)
    }
    class DY extends Error {
      constructor(YY, QY) {
        super(YY), this.code = QY, this.name = "SeatHttpError"
      }
    }
    async function GY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: HY,
        answer: vY,
        refusal: qY,
        lost: BY
      } = await KY(CY(YY, "reconnect", QY), JSON.stringify({
        reconnectionToken: bY
      }), lY);
      if (null !== BY) throw BY.error;
      if (!HY.ok) {
        const YY = null !== vY && "number" === typeof vY.code && 0 !== vY.code ? vY.code : HY.status;
        throw new DY(`the seat's reconnect was refused: ${null!==qY&&void 0!==qY?qY:`HTTP ${HY.status}`}`, YY)
      }
      if (null !== qY) throw eY(qY, vY);
      if (null === vY || !mY(vY)) throw new Error("the seat's reconnect answered " + (null === vY ? "without JSON" : "without a seat"));
      return {
        ...vY,
        reconnectionToken: bY
      }
    }
    const AY = 10;

    function LY(YY) {
      if (YY.byteLength < 2 || YY[0] !== AY) return null;
      const QY = 2 + YY[1];
      return QY > YY.byteLength ? null : (new TextDecoder).decode(YY.subarray(2, QY))
    }

    function mY(YY) {
      const QY = YY.room;
      return "string" === typeof YY.sessionId && "object" === typeof QY && null !== QY && "string" === typeof QY.roomId && "string" === typeof QY.processId && "string" === typeof QY.name
    }
  },
  43156: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => eY,
      A: () => rY,
      D: () => mY,
      G: () => wY,
      J: () => GY,
      K: () => AY,
      N: () => xY,
      R: () => jY,
      S: () => gY,
      U: () => oY,
      Y: () => OY,
      ab: () => KY,
      c: () => HY,
      db: () => DY,
      e: () => iY,
      eb: () => LY,
      g: () => zY,
      k: () => dY,
      m: () => CY,
      o: () => FY,
      p: () => hY,
      r: () => PY,
      t: () => uY,
      x: () => cY
    });
    var lY = bY(3817);
    const HY = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function vY(YY, QY) {
      return !ArrayBuffer.isView(YY) || YY instanceof DataView ? Array.isArray(YY) ? YY.map((YY => QY(YY))) : YY : Array.from(YY, (YY => QY(YY)))
    }

    function qY(YY) {
      if ("string" !== typeof YY) return YY;
      for (let QY = 0; QY < YY.length; QY++) {
        const bY = YY.charCodeAt(QY);
        if (bY >= 55296 && bY <= 57343) return VY.decode(BY.encode(YY))
      }
      return YY
    }
    const BY = new TextEncoder,
      VY = new TextDecoder;

    function yY(YY) {
      return YY
    }
    let pY;

    function ZY(YY) {
      return null === YY || "object" !== typeof YY ? YY : [qY(YY.policy), qY(YY.uB)]
    }

    function fY(YY) {
      return null === YY || "object" !== typeof YY ? YY : [vY(YY.Cb, yY), vY(YY.LV, yY)]
    }

    function CY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.vB), qY(QY.qB)];
      var QY
    }

    function oY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.id, QY.zV];
      var QY
    }

    function FY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.Vv, qY(QY.yv), QY.pv, qY(QY.Cv), QY.Kv, QY.ev, QY.Sv, qY(QY.Jv), qY(QY.kv)];
      var QY
    }

    function xY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.Vq, yY), QY.yq];
      var QY
    }

    function KY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.EV, (YY => qY(YY))), qY(QY.NV), QY.IV];
      var QY
    }

    function eY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.FB, yY), qY(QY.xB), qY(QY.eB), QY.DB];
      var QY
    }

    function DY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Yl), qY(QY.Ql)];
      var QY
    }

    function GY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.BB)];
      var QY
    }

    function AY(YY) {
      return qY(YY)
    }

    function LY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.zB), qY(QY.iB), qY(QY.policy), qY(QY.uB), vY(QY.OB, (YY => qY(YY)))];
      var QY
    }

    function mY(YY) {
      return ZY(YY)
    }

    function PY(YY) {
      return ZY(YY)
    }

    function rY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Mq)];
      var QY
    }

    function jY(YY) {
      return YY
    }

    function cY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Zq), qY(QY.fq)];
      var QY
    }

    function hY(YY) {
      return qY(YY)
    }

    function wY(YY) {
      return fY(YY)
    }

    function dY(YY) {
      return fY(YY)
    }

    function gY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.aq)];
      var QY
    }

    function zY(YY) {
      return (pY ??= (0, lY.g)().map((YY => YY.name)), pY).map((QY => {
        return "string" === typeof(bY = YY[QY]) ? qY(bY) : vY(bY, yY);
        var bY
      }))
    }

    function iY(YY) {
      return qY(YY)
    }

    function uY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.dV), qY(QY.gV)];
      var QY
    }

    function OY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.EB, QY.UB, QY.NB];
      var QY
    }
  },
  7674: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY
    });
    var lY = bY(2900),
      HY = bY(7679);
    let vY = null;

    function qY(YY) {
      vY = {
        pack: YY.metaData.id === lY.c ? null : YY
      }
    }

    function BY(YY) {
      return !(null === vY || !(0, HY.h)(vY.pack, YY)) && (vY = null, !0)
    }
  },
  40873: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37962: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      h: () => lY
    });
    const lY = "bloxd-wasm-joined",
      HY = "bloxd-wasm-first-view"
  },
  43266: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      followPageUiPack: () => wC,
      loadGameAheadOfCode: () => vZ,
      packForGame: () => hC,
      playWasmGame: () => sC,
      prefetchWasmPreviews: () => Rp,
      setGamePackConfirm: () => xf,
      startWasmPlay: () => uC,
      startWasmPreviews: () => Tp
    });
    var lY = bY(912),
      HY = bY(1555),
      vY = bY(720),
      qY = bY(43268),
      BY = bY(2547),
      VY = bY(18),
      yY = bY(6636),
      pY = bY(7015),
      ZY = bY(1760),
      fY = bY(2280),
      CY = bY(1765),
      oY = bY(38704),
      FY = bY(1636),
      xY = bY(12228),
      KY = bY(898),
      eY = bY(1644),
      DY = bY(5613),
      GY = bY(2411),
      AY = bY(5644);
    let LY = null,
      mY = null,
      PY = null,
      rY = !1,
      jY = "previews",
      cY = null,
      hY = !1,
      wY = 0,
      dY = null,
      gY = 0;

    function zY(YY) {
      jY = YY
    }

    function iY(YY) {
      var QY;
      const bY = YY instanceof Error ? YY.name : null;
      return null !== (QY = KY.e.find((YY => YY === bY))) && void 0 !== QY ? QY : "other"
    }

    function uY() {
      LY ??= performance.now()
    }

    function OY() {
      WY(null === cY || "ok" === cY ? "stopped" : cY)
    }

    function WY(YY) {
      var QY;
      const bY = dY;
      if (null === bY) return;
      dY = null;
      const lY = performance.now();
      (0, eY.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (QY = mY) && void 0 !== QY ? QY : bY) - bY)),
        bootMs: Math.round(lY - bY),
        recycles: wY
      }, {
        outcome: YY,
        deviceMemory: (0, DY.m)()
      })
    }

    function tY(YY) {
      mY ??= performance.now(), cY = YY, gY > 0 && EY()
    }

    function EY() {
      null !== mY && null !== cY && (0, FY.H)("wasm_loaded", mY, `${cY}:${(0,DY.m)()}`)
    }
    const UY = {
      ready: () => {
        GY.b.markAdmissionAwaited()
      },
      adEnded: () => {
        GY.b.markJoinAdEnded()
      },
      admitted: () => {
        GY.b.markAdmitted()
      }
    };
    var NY = bY(43276),
      IY = bY(438),
      sY = bY(802),
      nY = bY(29);
    var MY = bY(41448),
      aY = bY(1956),
      XY = bY(43278),
      TY = bY(12170),
      RY = bY(9267),
      SY = bY(42157),
      JY = bY(7443),
      kY = bY(41137),
      YQ = bY(43195),
      QQ = bY(43156);
    const bQ = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function lQ(YY) {
      const QY = {
        ...YQ.d[YY]
      };
      for (const bY of Object.keys(bQ[YY])) delete QY[bY];
      return QY
    }

    function HQ() {
      var YY, QY;
      return null === (YY = null === (QY = (0, kY.i)()) || void 0 === QY ? void 0 : QY.localPlayerAlive()) || void 0 === YY || YY
    }

    function vQ() {
      var YY, QY;
      return null !== (YY = null === (QY = (0, kY.i)()) || void 0 === QY ? void 0 : QY.localDeaths()) && void 0 !== YY ? YY : null
    }
    const qQ = {
        current: HQ,
        watch: YY => {
          let QY = HQ(),
            bY = vQ();
          return (0, JY.x)((() => {
            const lY = HQ(),
              HY = vQ(),
              vY = null !== HY && null !== bY && HY !== bY;
            bY = HY, vY ? (QY || YY(!0), YY(!1), lY && YY(!0), QY = lY) : lY !== QY && (QY = lY, YY(lY))
          }))
        }
      },
      BQ = {
        states: {
          ...lQ("states"),
          localPlayerAlive: qQ
        },
        events: {
          ...lQ("events"),
          localPlayerAliveSet: {
            watch: qQ.watch
          }
        },
        commands: {
          ...lQ("commands"),
          respawn: () => {
            var YY;
            null === (YY = (0, kY.i)()) || void 0 === YY || YY.respawn()
          },
          playEmote: YY => {
            var QY;
            null === (QY = (0, kY.i)()) || void 0 === QY || QY.send(QQ.c.PlayEmote, (0, QQ.J)({
              BB: YY
            }))
          },
          applyTemporaryThirdPerson: YY => {
            var QY;
            let {
              durationMs: bY
            } = YY;
            null === (QY = (0, kY.i)()) || void 0 === QY || QY.thirdPersonFor(bY)
          },
          bindCustomButtonKeys: YY => {
            var QY;
            null === (QY = (0, kY.i)()) || void 0 === QY || QY.bindCustomButtonKeys(YY)
          },
          pressCustomButton: YY => {
            var QY;
            let {
              id: bY,
              down: lY
            } = YY;
            null === (QY = (0, kY.i)()) || void 0 === QY || QY.pressCustomButton(bY, lY)
          },
          setLookSensitivity: () => {},
          wakeUp: YY => {
            const QY = (0, QQ.S)({
                aq: YY
              }),
              bY = () => {
                const YY = (0, kY.i)();
                return !(null !== YY && void 0 !== YY && YY.isSessionLive) || YY.send(QQ.c.StopSleeping, QY)
              };
            if (!bY()) {
              const YY = (0, JY.x)((() => {
                bY() && YY()
              }))
            }
          },
          setCameraZoom: YY => {
            var QY;
            null === (QY = (0, kY.i)()) || void 0 === QY || QY.setCameraZoom(YY)
          }
        },
        queries: lQ("queries"),
        lookups: {
          ...lQ("lookups"),
          cameraZoom: () => {
            var YY, QY;
            return null !== (YY = null === (QY = (0, kY.i)()) || void 0 === QY ? void 0 : QY.cameraZoom()) && void 0 !== YY ? YY : 0
          }
        }
      };
    var VQ = bY(41156),
      yQ = bY(6959),
      pQ = bY(41146),
      ZQ = bY(41151),
      fQ = bY(43282),
      CQ = bY(1566),
      oQ = bY(118),
      FQ = bY(6655),
      xQ = bY(3261),
      KQ = bY(1484);
    const eQ = {
      nq: () => (0, CQ.d)(),
      inbuiltOverwritten: () => FQ.f,
      reflectApplyHit: () => KQ.b,
      definerHit: () => oQ.currentUrl.c,
      emitReplaced: () => (0, VY.d)(),
      confirmMesh: () => (0, xQ.e)(),
      confirmMeshHitStack: () => (0, xQ.g)()
    };
    var DQ = bY(41164),
      GQ = bY(43290);
    var AQ = bY(16),
      LQ = bY(2553),
      mQ = bY(2520),
      PQ = bY(2599),
      rQ = bY(1517),
      jQ = bY(1561),
      cQ = bY(40964);

    function hQ() {
      return jQ.g.get().getCurrentLanguageCode()
    }

    function wQ(YY) {
      const QY = () => {
        YY({
          translate: (YY, QY) => (0, rQ.s)(hQ(), YY, QY),
          keyBindingText: YY => {
            const QY = (0, mQ.p)(YY, AQ.d.get("isTouchScreen"));
            return null !== QY ? (0, rQ.w)(hQ(), QY.translationKey, QY.params) : (0, mQ.l)((0, mQ.o)(YY))
          },
          socialBadge: PQ.g,
          hiddenNames: LQ.d.shown,
          loadsFontRest: (0, cQ.c)(hQ())
        })
      };
      let bY = !1;
      const lY = () => {
        const YY = hQ();
        (0, rQ.l)(YY).then((() => {
          bY || YY !== hQ() || QY()
        }))
      };
      let HY = (0, PQ.k)();
      QY(), lY();
      const vY = [(0, jQ.i)((() => {
        QY(), lY()
      })), (0, VY.p)("customBindingsChanged", QY), (0, VY.p)("appManagerUpdated|isTouchScreen", QY), (0, PQ.b)((() => {
        const YY = (0, PQ.k)();
        YY !== HY && (HY = YY, QY())
      })), LQ.d.subscribe(QY)];
      return () => {
        bY = !0;
        for (const YY of vY) YY()
      }
    }
    var dQ = bY(1519),
      gQ = bY(43068),
      zQ = bY(41211);
    const iQ = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: dQ.wasmScreens
    };
    let uQ = null;

    function OQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === uQ ? function(YY) {
        var QY, bY;
        let lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [HY, vY] = YY.split(":"), qY = null !== (QY = null === (bY = iQ[HY]) || void 0 === bY ? void 0 : bY[vY]) && void 0 !== QY ? QY : YY;
        return qY.replace(/\{\{(\w+)\}\}/g, ((YY, QY) => {
          var bY;
          return null !== (bY = lY[QY]) && void 0 !== bY ? bY : YY
        }))
      }(YY, QY) : uQ(YY, QY)
    }

    function WQ(YY, QY) {
      (0, gQ.c)();
      const bY = document.createElement("div");
      bY.setAttribute("role", "alertdialog"), bY.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const lY = document.createElement("div");
      lY.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const HY = document.createElement("h2");
      HY.textContent = OQ(YY.title);
      const vY = document.createElement("p");
      if (vY.textContent = OQ(YY.help, YY.helpValues), vY.style.whiteSpace = "pre-line", lY.append(HY, vY), YY.discordLink) {
        const YY = document.createElement("a");
        YY.href = zQ.e, YY.target = "_blank", YY.rel = "noreferrer", YY.style.color = "#8ab4ff", YY.textContent = OQ("wasmScreens:reportOnDiscord"), lY.append(YY)
      }
      const qY = document.createElement("div");
      return qY.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", lY.append(qY), bY.append(lY), document.body.append(bY), new Promise((lY => {
        const HY = YY => {
            null === QY || void 0 === QY || QY.removeEventListener("abort", vY), bY.remove(), lY(YY)
          },
          vY = () => {
            HY(!1)
          };
        null === QY || void 0 === QY || QY.addEventListener("abort", vY, {
          once: !0
        });
        const BY = (YY, QY) => {
          const bY = document.createElement("button");
          bY.textContent = OQ(YY), bY.style.cssText = "padding:0.5rem 1.25rem;font:inherit", bY.addEventListener("click", (() => {
            HY(QY)
          })), qY.append(bY)
        };
        null !== YY.cancel && BY(YY.cancel, !1), BY(YY.confirm, !0)
      }))
    }
    var tQ = bY(12164),
      EQ = bY(745),
      UQ = bY(753),
      NQ = bY(2575),
      IQ = bY(3224),
      sQ = bY(43262),
      nQ = bY(3230);
    const MQ = ["none", "idle", "now"];

    function aQ() {
      const YY = () => (0, IQ.v)();
      return {
        memoryBytes: () => (0, IQ.n)().buffer.byteLength,
        reserveUpFront: QY => YY().vf(QY),
        reserveAhead: QY => YY().Hf(QY),
        setCeiling: QY => {
          YY().qf(QY)
        },
        lowWater: () => MQ[YY().lf()] ?? "none",
        stats: () => function(YY) {
          const QY = new Uint32Array((0, IQ.n)().buffer, YY, 17),
            bY = YY => QY[YY] ?? 0,
            lY = YY => ({
              upFront: bY(YY),
              ahead: bY(YY + 1),
              onDemandInFrame: bY(YY + 2),
              onDemand: bY(YY + 3)
            });
          return {
            memoryBytes: bY(0),
            initialBytes: bY(1),
            liveBytes: bY(2),
            peakLiveBytes: bY(3),
            headroomBytes: bY(4),
            unusedBytes: bY(5),
            ceilingBytes: bY(6),
            reservesRefused: bY(7),
            grows: lY(8),
            grownBytes: lY(12),
            allocationsRefused: bY(16)
          }
        }(YY().Bf()),
        takeBallast: () => YY().Vf(),
        takePressure: () => YY().yf()
      }
    }
    var XQ = bY(7289);
    var TQ = bY(43219),
      RQ = bY(1649),
      SQ = bY(2393),
      JQ = bY(1651),
      kQ = bY(5658),
      Yb = bY(2569),
      Qb = bY(3265),
      bb = bY(41454),
      lb = bY(41461),
      Hb = bY(978);
    var vb = bY(5912);
    let qb = null;
    var Bb = bY(1521),
      Vb = bY(1538),
      yb = bY(2421),
      pb = bY(6534),
      Zb = bY(6624),
      fb = bY(6108),
      Cb = bY(57),
      ob = bY(1041),
      Fb = bY(2396),
      xb = bY(1033),
      Kb = bY(11963),
      eb = bY(1021),
      Db = bY(43296),
      Gb = bY(7450),
      Ab = bY(6550);

    function Lb(YY) {
      let {
        surface: QY,
        backend: bY
      } = YY;
      const lY = (HY = QY.width, vY = QY.height, Math.max(0, HY) * Math.max(0, vY) * 8);
      var HY, vY;
      if ("webgl" !== bY && "webgl1" !== bY) return lY;
      try {
        var qY;
        const YY = QY,
          lY = "webgl" === bY ? YY.getContext("webgl2") : YY.getContext("webgl");
        null === lY || void 0 === lY || null === (qY = lY.getExtension("WEBGL_lose_context")) || void 0 === qY || qY.loseContext()
      } catch {}
      return lY
    }
    var mb = bY(6567);

    function Pb(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var bY;
        const lY = QY(),
          HY = YY ? lY.getContext("webgl") : lY.getContext("webgl2");
        return null !== HY && (null === (bY = HY.getExtension("WEBGL_lose_context")) || void 0 === bY || bY.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var rb = bY(43246),
      jb = bY(41431);
    const cb = (hb = function(YY) {
      const QY = new URLSearchParams(YY).get("wasmFill");
      return "any" === QY || "cores" === QY ? QY : null
    }("undefined" === typeof window ? "" : window.location.search), wb = Hb.b.wasm_fill_any_cores_v1, null !== hb ? "any" === hb : "any_cores" === wb);
    var hb, wb;
    const db = "[bloxd-wasm-client]",
      gb = [6e4, 12e4];
    let zb, ib = null;

    function ub(YY, QY) {
      clearTimeout(zb), ib = YY;
      const bY = (YY, lY, HY) => {
        zb = setTimeout((() => {
          const {
            due: HY,
            filledBefore: vY
          } = (0, rb.b)(), qY = function(YY, QY, bY) {
            if (!(0, jb.b)(cb)) return "gate";
            const lY = YY.joined();
            return null === lY ? "no-game" : lY !== ib ? "other-game" : YY.halted() ? "halted" : QY > 0 ? null : bY > 0 ? "filled-before" : "none-listed"
          }(QY, HY, vY);
          if ((0, eY.logClientMeasurement)("wasm_cache_fill", {
              due: HY,
              filledBefore: vY,
              atS: lY / 1e3
            }, {
              result: null !== qY && void 0 !== qY ? qY : "filling"
            }), null === qY) {
            console.info(`${db} wasm cache fill: downloading ${HY} module(s) for the HTTP cache, ${lY/1e3} s after playable`);
            const YY = performance.now();
            return void(0, rb.c)().then((QY => {
              let {
                downloaded: bY,
                failed: lY
              } = QY;
              const HY = (0, rb.b)().due,
                vY = Math.round(performance.now() - YY),
                qY = lY > 0 ? "failed" : HY > 0 ? "left" : "filled";
              (0, eY.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: bY,
                failed: lY,
                left: HY,
                ms: vY
              }, {
                result: qY
              }), console.info(`${db} wasm cache fill ${qY}: ${bY} downloaded, ${lY} failed, ${HY} still due, ${vY} ms`)
            }))
          }
          const BY = "gate" === qY ? void 0 : gb[YY + 1],
            VY = `${db} wasm cache fill skipped: ${qY}, ${lY/1e3} s after playable, ${`${HY} module(s) due, ${vY} filled before`}${void 0===BY?"":"; checking again later"}`;
          "none-listed" === qY || "filled-before" === qY ? console.info(VY) : "gate" !== qY && console.warn(VY), void 0 !== BY && bY(YY + 1, BY, BY - lY)
        }), HY)
      };
      bY(0, gb[0], gb[0])
    }
    var Ob = bY(41070),
      Wb = bY(1180);
    const tb = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Eb = bY(43302);
    class Ub {
      constructor(YY, QY, bY) {
        this.showView = YY, this.holdForAd = QY, this.render = bY
      }
      pointerUnlockRequestsChanged() {
        (0, Db.p)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Db.i)())
        }]
      }
      setGameViewShown(YY) {
        this.showView(YY)
      }
      setGameView(YY) {
        (0, Eb.l)(YY)
      }
      videoAdHold(YY, QY) {
        this.holdForAd(YY, QY)
      }
      gameRender() {
        return this.render()
      }
    }
    class Nb {
      leave(YY) {
        ! function(YY) {
          if (null !== (0, CY.e)().websocketUrl) try {
            (0, JY.H)().leaveGame(YY)
          } finally {
            (0, CY.r)({
              websocketUrl: null
            })
          }
        }(YY)
      }
      isReplay() {
        return !1
      }
    }
    class Ib {
      constructor(YY) {
        this.workMs = YY
      }
      watchFrameStarts(YY) {
        return (0, JY.p)(YY)
      }
      watchFrames(YY) {
        return (0, JY.m)(YY)
      }
      watchTicks(YY) {
        return (0, JY.x)(YY)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var sb = bY(41216),
      nb = bY(1767),
      Mb = bY(43310);

    function ab(YY) {
      return YY >= 0 ? Math.min(1, YY) : 0
    }

    function Xb(YY, QY) {
      const {
        fade: bY
      } = YY;
      return null === bY || QY - bY.at >= bY.ms ? YY.volume : bY.from + (YY.volume - bY.from) * Math.max(0, (QY - bY.at) / bY.ms)
    }

    function Tb(YY) {
      const QY = Object.entries(YY),
        bY = new Uint32Array(QY.length);
      let lY = 0;
      for (const [qY, [, BY]] of QY.entries()) bY[qY] = BY.length, lY += BY.length;
      const HY = new Float64Array(3 * lY);
      let vY = 0;
      for (const [, qY] of QY)
        for (const YY of qY) HY.set(YY, vY), vY += 3;
      return {
        blocks: QY.map((YY => {
          let [QY] = YY;
          return QY
        })).join("\0"),
        counts: bY,
        values: HY
      }
    }
    class Rb {
      constructor(YY, QY) {
        this.core = YY, this.warn = QY, this.latest = 0
      }
      async feed() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb;
        const QY = ++this.latest;
        let bY;
        try {
          bY = await YY()
        } catch (lY) {
          return void(this.core.isStopped || QY !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", lY))
        }
        QY === this.latest && (this.core.setBlockColours(bY) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Sb() {
      return Tb((await bY.e(10).then((() => bY(38768)))).averageColors)
    }
    var Jb = bY(7455),
      kb = bY(7463),
      Yl = bY(41092),
      Ql = bY(5879),
      bl = bY(41214),
      ll = bY(41061),
      Hl = bY(731),
      vl = bY(42338),
      ql = bY(722),
      Bl = bY(446),
      Vl = bY(41010);
    const yl = [3e4, 12e4, 3e5];
    class pl extends Error {}
    const Zl = {
      mobTypes: Hl.r,
      vehicleTypes: vl.b,
      mobAiStates: Hl.p,
      playerPoses: ql.m
    };
    var fl = bY(40989),
      Cl = bY(41014),
      ol = bY(41037),
      Fl = bY(41085),
      xl = bY(5609),
      Kl = bY(1296),
      el = bY(9594),
      Dl = bY(43319),
      Gl = bY(43327),
      Al = bY(3286),
      Ll = bY(1626);
    const ml = "Reconnecting";
    class Pl {
      constructor(YY) {
        this.hooks = YY, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = YY => {
          YY.persisted || this.leave()
        }, this.controller = new Al.e((QY => YY.reconnect(QY)), {
          isSessionLive: () => !this.ended && YY.isLive(),
          onPhaseChanged: YY => {
            this.onPhaseChanged(YY)
          },
          onReconnected: QY => {
            YY.onReconnected(QY)
          },
          onGaveUp: QY => {
            !this.ended && YY.isLive() && YY.onGaveUp(this.sessionBased, QY)
          }
        })
      }
      onInitialInfo(YY, QY) {
        this.graceMs = YY, this.sessionBased = QY
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(YY) {
        this.ended || this.controller.onConnectionLost(YY, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const YY = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          QY = this.controller.heldToken;
        this.end(), YY && "" !== QY && this.hooks.releaseSeat(QY)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(YY) {
        const QY = (0, Al.D)(YY);
        QY !== this.stopped && (this.stopped = QY, this.hooks.freeze(QY));
        const bY = "frozen" === YY || "resuming" === YY && this.frozen;
        bY && !this.frozen ? (0, Ll.v)(ml, {
          overridesPause: !0
        }) : !bY && this.frozen && (0, Ll.u)(ml), this.frozen = bY, this.setListening("connected" !== YY), VY.n.Rp(Al.x, bY ? "frozen" : YY)
      }
      setListening(YY) {
        YY !== this.listening && (this.listening = YY, YY ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var rl = bY(7484),
      jl = bY(4127);
    const cl = jl.x.KeysDisabled | jl.x.LookFrozen | jl.x.ClicksSuppressed,
      hl = Al.h;
    var wl = (0, Gl.e)("resumingConn");
    class dl {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = YY, this.now = QY, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, wl, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Pl({
          reconnect: YY => this.reconnect(YY),
          isLive: () => YY.isLive(),
          onReconnected: QY => {
            this.landed = QY, YY.onReconnected(QY), this.landIfResumed()
          },
          onGaveUp: (QY, bY) => {
            this.abortAttempt(), YY.onGaveUp(QY, bY)
          },
          freeze: QY => {
            YY.pN(QY), (0, rl.f)(cl, QY ? cl : 0, "reconnectFreeze")
          },
          releaseSeat: YY => {
            this.releaseSeat(YY)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Dl.e)(this, wl)[wl]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(YY) {
        let {
          conn: QY,
          graceMs: bY,
          sessionBased: lY,
          replayOffer: HY
        } = YY;
        this.session.onInitialInfo(bY, lY), this.isResuming() && (this.initialInfoConn = QY, this.initialInfoOffer = HY, this.landIfResumed())
      }
      onResumeComplete(YY) {
        0 !== YY && (YY === (0, Dl.e)(this, wl)[wl] ? ((0, Dl.e)(this, wl)[wl] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = YY))
      }
      onDropped(YY) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Dl.e)(this, wl)[wl] = 0, this.session.onConnectionLost(YY)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Dl.e)(this, wl)[wl] = 0, this.session.end()
      }
      reconnect(YY) {
        const QY = this.attempt;
        if (null !== QY && this.awaitingJoinRoom(QY)) return QY.result;
        this.abortAttempt();
        const bY = new AbortController,
          lY = this.drops,
          HY = {
            attachedAt: null
          },
          vY = this.shell.reconnect(YY, bY.signal, (() => {
            HY.attachedAt = this.now()
          })).then((YY => {
            if (this.clearAttempt(qY), this.drops !== lY) throw new Error("the resumed room dropped before its attempt settled");
            return YY
          }), (YY => {
            throw this.clearAttempt(qY), YY
          })),
          qY = {
            abort: bY,
            socket: HY,
            result: vY
          };
        return this.attempt = qY, vY
      }
      clearAttempt(YY) {
        this.attempt === YY && (this.attempt = null)
      }
      abortAttempt() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const QY = this.attempt;
        this.attempt = null, null === QY || void 0 === QY || QY.abort.abort(YY)
      }
      awaitingJoinRoom(YY) {
        const QY = YY.socket.attachedAt;
        return null !== QY && this.now() - QY < hl
      }
      releaseSeat(YY) {
        const QY = this.attempt,
          bY = null !== QY && this.awaitingJoinRoom(QY);
        this.abortAttempt(new pQ.n), bY || this.shell.releaseSeat(YY)
      }
      landIfResumed() {
        const YY = this.landed;
        if (null !== YY && YY.conn === this.initialInfoConn) {
          const QY = this.initialInfoOffer && this.completedEarlyConn !== YY.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !QY) return void this.session.onResumed();
          (0, Dl.e)(this, wl)[wl] = YY.conn, this.session.onResuming()
        }
      }
    }
    class gl {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = YY, this.now = QY, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var YY;
          const QY = this.now(),
            bY = QY - this.lastCheckAt <= 2e3;
          this.lastCheckAt = QY;
          const lY = "visible" === document.visibilityState;
          !lY || bY && this.wasVisible || (this.resumedAt = QY), this.wasVisible = lY, lY && null !== (YY = tb.serverSilenceExcused) && void 0 !== YY && YY.call(tb) ? this.lastHeardAt = QY : lY && QY - this.lastHeardAt > 12e3 && QY - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = QY(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var zl = bY(43329),
      il = bY(41043),
      ul = bY(41041),
      Ol = bY(2900),
      Wl = bY(2494),
      tl = bY(6375),
      El = bY(41063),
      Ul = bY(7674);

    function Nl(YY) {
      let {
        pack: QY,
        gameSource: bY
      } = YY;
      if (null !== bY && "" !== bY) return `game:${bY}`;
      if (null === QY) return "default";
      const {
        id: lY,
        version: HY
      } = QY.metaData;
      if (lY !== Ol.n.CUSTOM) return `${lY}@${HY}`;
      const vY = [];
      for (const qY of [QY.textureOverrides, QY.modelOverrides, QY.animations])
        for (const [YY, QY] of Object.entries(null !== qY && void 0 !== qY ? qY : {})) vY.push(`${YY}:${QY.length}`);
      return `${lY}:${(0,Wl.o)(vY.join())}`
    }
    var Il = bY(6617),
      sl = bY(5895),
      nl = bY(43336),
      Ml = bY(1254),
      al = bY(5904),
      Xl = bY(105),
      Tl = bY(5716),
      Rl = bY(5674),
      Sl = bY(5706),
      Jl = bY(5681),
      kl = bY(38229),
      YH = bY(6385),
      QH = bY(41126),
      bH = bY(41118),
      lH = bY(41129);
    const HH = kb.Y.ChunkRequested | kb.Y.ChunkStored | kb.Y.MeshLanded | kb.Y.PlayerChunk | kb.Y.WorldgenQueued | kb.Y.WorldgenGenerated;
    var vH = bY(6086),
      qH = bY(42023),
      BH = bY(4133),
      VH = bY(2092),
      yH = bY(2193),
      pH = bY(4665),
      ZH = bY(5126),
      fH = bY(781),
      CH = bY(845);
    const oH = 5,
      FH = 1e4,
      xH = 150,
      KH = xH + 10;
    let eH, DH = [],
      GH = 0,
      AH = !1;

    function LH(YY, QY) {
      AH || (AH = !0, document.addEventListener("pointerlockchange", (() => {
        GH++
      })));
      const bY = GH,
        lY = performance.now();
      clearTimeout(eH), eH = setTimeout((() => {
        const HY = performance.now();
        HY - lY > 2 * xH || !YY() || ! function(YY) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && GH === YY && !(0, fY.f)()
        }(bY) || (DH = DH.filter((YY => HY - YY < FH)), DH.length >= oH || (DH.push(HY), window.focus(), QY()))
      }), xH)
    }
    var mH = bY(2305);

    function PH(YY) {
      const QY = YY instanceof Element && YY !== document.body && YY !== document.documentElement && !(0, yH.i)(YY) && !YY.closest("#root");
      return {
        editable: (0, mH.i)(YY),
        outsideView: QY
      }
    }
    var rH = bY(4139),
      jH = bY(7479),
      cH = bY(1688),
      hH = bY(43343),
      wH = bY(6870);
    const dH = 1e3 / 72;
    class gH {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(YY, QY, bY) {
        if (null !== this.fell) return null;
        if (!bY) return this.leftPlay(), null;
        const lY = this.lastMs;
        if (this.lastMs = YY, null === lY) return null;
        const HY = YY - lY;
        if (!(HY > 0) || HY > 5e3) return this.leftPlay(), this.lastMs = YY, null;
        this.started = !0, this.playMs += HY, this.sinceEnteredMs += HY, this.windowMs += HY, this.intervals.push(HY);
        const vY = HY > wH.e,
          qY = "drawn" !== QY;
        return this.late += vY ? 1 : 0, this.undrawn += qY ? 1 : 0, this.hitches += vY || qY ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const YY = this.intervals.length,
          QY = zH(this.intervals),
          bY = this.late / YY,
          lY = this.undrawn / YY,
          HY = QY <= 20 && this.hitches / YY >= .2,
          vY = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), vY ? (this.badInRow = HY ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: QY,
          lateShare: bY,
          undrawnShare: lY
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function zH(YY) {
      var QY;
      const bY = [...YY].sort(((YY, QY) => YY - QY));
      return null !== (QY = bY[bY.length >> 1]) && void 0 !== QY ? QY : Number.NaN
    }
    const iH = 1e3,
      uH = {
        look: 1 / 0,
        press: 1 / 0
      };
    let OH = null,
      WH = !1;

    function tH(YY, QY) {
      if (!WH) return;
      null !== OH && OH[QY ? "lookStamps" : "pressStamps"]++;
      const bY = QY ? "look" : "press";
      YY < uH[bY] && (uH[bY] = YY)
    }

    function EH(YY, QY, bY, lY) {
      if ("mid_frames" !== QY) return YY;
      const {
        parts: HY,
        overridden: vY
      } = (0, Jl.h)();
      if (!HY.has("transfer")) return console.info(`[mid frames] parts ${[...HY].join(",")||"none"}: no transfer`), YY;
      vY && console.info(`[mid frames] parts ${[...HY].join(",")}`);
      const qY = bY ? lY ? function() {
        var YY;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const QY = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === QY || void 0 === QY || null === (YY = QY.getExtension("WEBGL_lose_context")) || void 0 === YY || YY.loseContext(), null !== QY
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== qY ? (console.info(`[mid frames] none this session: ${qY}`), YY) : YY.transferControlToOffscreen()
    }
    class UH {
      constructor() {
        this.element = null
      }
      set(YY) {
        if (YY === (null !== this.element)) return;
        var QY;
        if (!YY) return null === (QY = this.element) || void 0 === QY || QY.remove(), void(this.element = null);
        const bY = document.createElement("div");
        bY.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(bY), bY.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = bY
      }
    }
    class NH {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = YY, this.sumMs = 0, this.count = 0
      }
      add(YY) {
        this.sumMs += YY, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * YY) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class IH {
      constructor(YY, QY, bY) {
        var lY, HY;
        this.arm = YY, this.offscreen = QY, this.host = bY, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new UH, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, cH.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new NH(null === (lY = this.lagSamples) || void 0 === lY ? void 0 : lY.raf), this.lagMid = new NH(null === (HY = this.lagSamples) || void 0 === HY ? void 0 : HY.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new gH, this.drewMid = !1;
        const {
          parts: vY,
          overridden: qY
        } = (0, Jl.h)();
        this.parts = vY, this.partsOverridden = qY, this.since = performance.now(), WH = !0, uH.look = 1 / 0, uH.press = 1 / 0, null !== this.lagSamples && (OH = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(YY, QY, bY, lY) {
          window.__bloxdMidFrameLag = () => ({
            arm: YY,
            offscreen: QY,
            raf: sH(bY.raf),
            mid: sH(bY.mid),
            counts: {
              ...lY
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, OH))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(YY, QY) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && YY && !(0, hH.e)(iH, QY)
      }
      animationFrame(YY) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(YY - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = YY
      }
      afterAnimationFrame(YY, QY, bY) {
        const lY = performance.now();
        "drawn" === QY && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, lY, !0));
        const HY = this.host.inGame(),
          vY = this.fallBackWatch.frame(YY, QY, HY && !document.hidden);
        if (null !== vY && this.fallBack(vY), this.hold.set(this.holds(HY, lY)), lY - this.since >= 6e4 && this.HZ(lY), !this.drawsMids) return;
        const qY = this.intervalMs(),
          BY = this.skipWhy(HY, qY, QY, lY - bY, lY);
        null === BY ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, YY + qY / 2 - lY))) : this.skip(BY)
      }
      fallBack(YY) {
        this.clearTimer(),
          function(YY, QY, bY) {
            (0, eY.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(YY.playMs / 1e3),
              median_ms: Math.round(10 * YY.medianMs) / 10,
              late_pct: Math.round(100 * YY.lateShare),
              undrawn_pct: Math.round(100 * YY.undrawnShare)
            }, {
              ...bY,
              drew: QY ? "yes" : "no"
            }), (0, FY.C)({
              value: QY ? "midfb_drew" : "midfb_shadow",
              playMs: YY.playMs
            })
          }(YY, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), WH = !1, this.HZ(performance.now())
      }
      skipWhy(YY, QY, bY, lY, HY) {
        return YY ? document.hidden ? "hidden" : (0, hH.e)(iH, HY) ? "projected" : QY >= dH && QY <= 20 ? "paced" === bY ? "gpu_paced" : Math.max(lY, this.midCostMs) > QY / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, hH.e)(iH, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const YY = performance.now(),
          QY = this.host.runMid(YY);
        switch (this.midCostMs = performance.now() - YY, QY) {
          case Jb.Pb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Jb.Pb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Jb.Pb.NotDrawn:
            this.skip("not_drawn");
            break;
          case Jb.Pb.Refused:
            this.skip("refused"), this.countRefusal(YY)
        }
      }
      intervalMs() {
        return zH(this.intervals)
      }
      skip(YY) {
        var QY;
        this.skips.set(YY, (null !== (QY = this.skips.get(YY)) && void 0 !== QY ? QY : 0) + 1), null !== this.lagSamples && this.count(`skip_${YY}`)
      }
      countRefusal(YY) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const QY = this.host.midRefusal(YY);
        0 === QY && this.count("refused_unexplained");
        for (let bY = 0; bY < 32; bY++) QY & 1 << bY && this.count(`refused_bit_${bY}`)
      }
      count(YY) {
        var QY;
        null !== this.lagSamples && null !== OH && (OH[YY] = (null !== (QY = OH[YY]) && void 0 !== QY ? QY : 0) + 1)
      }
      drew(YY, QY, bY) {
        const lY = bY ? Math.min(uH.look, uH.press) : uH.look;
        lY !== 1 / 0 && YY.add(QY - lY), uH.look = 1 / 0, bY && (uH.press = 1 / 0)
      }
      HZ(YY) {
        var QY, bY;
        const lY = (YY - this.since) / 1e3;
        if (0 === this.rafDrawn || lY <= 0) return void(this.since = YY);
        const HY = this.intervalMs(),
          vY = {
            seconds: Math.round(lY),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / lY * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(HY) ? Math.round(10 * HY) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [qY, BY] of this.skips) vY[`skip_${qY}`] = BY;
        (0, eY.logClientMeasurement)("mid_frames", vY, this.tags), this.since = YY, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new NH(null === (QY = this.lagSamples) || void 0 === QY ? void 0 : QY.raf), this.lagMid = new NH(null === (bY = this.lagSamples) || void 0 === bY ? void 0 : bY.mid)
      }
    }

    function sH(YY) {
      const QY = [...YY].sort(((YY, QY) => YY - QY)),
        bY = YY => {
          var bY;
          return 0 === QY.length ? null : null !== (bY = QY[Math.min(QY.length - 1, Math.ceil(YY * QY.length) - 1)]) && void 0 !== bY ? bY : null
        };
      return {
        n: QY.length,
        p50: bY(.5),
        p90: bY(.9),
        p99: bY(.99)
      }
    }
    const nH = new Set([Jb.lb.KeyDown, Jb.lb.MouseMove, Jb.lb.MouseDown, Jb.lb.Wheel, Jb.lb.TouchStart, Jb.lb.TouchMove]);

    function MH(YY) {
      return (YY.shiftKey ? Jb.Sb.Shift : 0) | (YY.ctrlKey ? Jb.Sb.Ctrl : 0) | (YY.altKey ? Jb.Sb.Alt : 0) | (YY.metaKey ? Jb.Sb.Meta : 0) | ("repeat" in YY && YY.repeat ? Jb.Sb.Repeat : 0) | (YY.isTrusted ? 0 : Jb.Sb.Untrusted | function(YY) {
        try {
          const {
            editable: QY,
            outsideView: bY
          } = PH(YY.target);
          return (QY ? Jb.Sb.UntrustedEditable : 0) | (bY ? Jb.Sb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(YY))
    }

    function aH(YY) {
      return "touchOnly" !== (0, fH.c)() && "function" === typeof YY.requestPointerLock && !(0, pH.f)(navigator.userAgent)
    }

    function XH(YY) {
      return 0 === YY.button ? YY.altKey ? jH.h["Alt+Left Click"] : jH.h.Mouse1 : 1 === YY.button ? jH.h.Mouse2 : jH.h.Mouse3
    }

    function TH(YY) {
      return 1 === YY ? 4 : 2 === YY ? 2 : 1 << YY
    }
    const RH = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      SH = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      JH = 32768,
      kH = 1;

    function Yv(YY) {
      return Math.min(Math.max(Math.round(YY), 0), 65535)
    }

    function Qv(YY, QY, bY) {
      const lY = [],
        HY = (YY, QY, bY, HY) => {
          const vY = YY => {
            (0, yH.m)(YY) || bY(YY)
          };
          YY.addEventListener(QY, vY, HY), lY.push((() => {
            YY.removeEventListener(QY, vY, HY)
          }))
        },
        vY = {
          capture: !0,
          passive: !0
        },
        qY = (YY, bY, lY, HY, vY) => (!(0, rH.d)() || !nH.has(YY)) && (QY(YY, bY, lY, HY, vY), !0),
        BY = () => document.pointerLockElement === YY,
        VY = (0, CH.f)(),
        yY = YY => {
          YY.ctrlKey && bY.ctrlCombosAreGames() && !(0, rl.d)(YY.target) && !(0, ZH.g)(YY) && YY.preventDefault()
        },
        pY = (YY, lY, HY) => {
          bY.inspect(YY, lY, !1), QY(Jb.lb.KeyUp, lY, 0, 0, (0, BH.k)(HY, YY.timeStamp)), bY.keyReleased(lY)
        },
        ZY = new Map,
        fY = (YY, QY, bY) => YY[bY] || ("AltRight" === QY || "ControlLeft" === QY) && YY.getModifierState("AltGraph"),
        CY = new Map,
        oY = () => {
          ZY.clear(), CY.clear()
        },
        FY = YY => {
          if (YY.isTrusted && document.hasFocus())
            for (const [QY, bY] of CY) CY.delete(QY), fY(YY, QY, bY) || (ZY.delete(QY), pY(YY, jH.h[QY], MH(YY)))
        };
      YY.tabIndex = -1;
      let xY = 0,
        KY = 0;
      const eY = () => {
          const QY = YY.getBoundingClientRect();
          xY = QY.left, KY = QY.top
        },
        DY = !bY.canLock(),
        GY = DY && (0, pH.f)(navigator.userAgent);
      let AY = "mouse";
      const LY = () => !BY() && ("mouse" === AY || !bY.touchUiShown()),
        mY = (YY, QY, bY) => {
          const lY = (Yv(YY.clientX - xY) | Yv(YY.clientY - KY) << 16) >>> 0;
          qY(Jb.lb.MouseMove, Jb.Vb.Point, QY, bY, lY)
        };
      let PY = !1,
        rY = 0;
      const jY = () => {
        PY && (PY = !1, bY.viewShown() && (0, Db.z)())
      };
      lY.push((() => {
        clearTimeout(rY)
      })), HY(window, "keydown", (YY => {
        "Escape" === YY.key ? (0, Db.s)(!0) : YY.repeat || (0, rl.d)(YY.target) || (PY = !0, clearTimeout(rY), rY = window.setTimeout(jY, 0))
      }), vY), HY(window, "keydown", (YY => {
        jY(), yY(YY), FY(YY);
        const QY = jH.h[YY.code];
        if ("number" !== typeof QY || !bY.viewShown()) return;
        const lY = (0, rl.d)(YY.target);
        lY || !bY.prevents(QY) && !RH.has(YY.code) || YY.preventDefault(), YY.repeat || bY.inspect(YY, QY, !0), qY(Jb.lb.KeyDown, QY, 0, 0, (0, BH.k)(MH(YY), YY.timeStamp)) && ZY.set(YY.code, QY), lY || bY.keyPressed(QY)
      }), {
        capture: !1,
        passive: !1
      }), HY(window, "keyup", (YY => {
        "Escape" === YY.key && (0, Db.s)(!1), yY(YY), ZY.delete(YY.code), CY.delete(YY.code), FY(YY);
        const QY = jH.h[YY.code];
        "number" === typeof QY && pY(YY, QY, MH(YY))
      }), {
        capture: !0,
        passive: !1
      }), HY(window, "mousemove", (YY => {
        "mouse" === AY && LY() ? mY(YY, YY.movementX, YY.movementY) : BY() ? (tH(YY.timeStamp, !0), qY(Jb.lb.MouseMove, Jb.Vb.Stamped, YY.movementX, YY.movementY, (0, BH.k)(0, YY.timeStamp))) : qY(Jb.lb.MouseMove, 0, YY.movementX, YY.movementY, 0)
      }), vY);
      let cY = 0,
        hY = 0;
      const wY = [];
      let dY = 0,
        gY = !1;
      const zY = (YY, lY) => {
          var HY;
          const vY = lY <= 2 ? null !== (HY = wY[lY]) && void 0 !== HY ? HY : XH(YY) : void 0;
          void 0 !== vY && bY.inspect(YY, vY, !1), QY(Jb.lb.MouseUp, lY, YY.clientX, YY.clientY, (0, BH.k)(MH(YY), YY.timeStamp)), void 0 !== vY && bY.keyReleased(vY)
        },
        iY = (YY, QY, bY) => {
          const lY = YY.isTrusted && "number" === typeof YY.buttons;
          if (bY && (dY = lY && 0 !== (YY.buttons & TH(QY)) ? dY | 1 << QY : dY & ~(1 << QY)), !lY) return; - 1 === QY && 0 !== YY.buttons && (gY = !0);
          const HY = (hY | cY) & dY;
          if (0 !== HY && (-1 !== QY || gY))
            for (let vY = 0; HY >> vY !== 0; vY++) {
              const bY = 1 << vY;
              vY !== QY && 0 !== (HY & bY) && 0 === (YY.buttons & TH(vY)) && (dY &= ~bY, cY &= ~bY, 0 !== (hY & bY) && (hY &= ~bY, zY(YY, vY)))
            }
        };
      let uY = !1,
        OY = !1;
      HY(YY, "mousedown", (YY => {
        if ((0, rH.d)()) return;
        FY(YY), iY(YY, YY.button, !0);
        const lY = 1 << YY.button;
        if (!BY() && (0, Db.w)() && (0, Db.c)() && (OY = !0, !uY)) return void(cY |= lY);
        cY &= ~lY;
        const HY = YY.button <= 2 ? XH(YY) : void 0;
        void 0 !== HY && (wY[YY.button] = HY, bY.inspect(YY, HY, !0)), LY() && mY(YY, 0, 0), QY(Jb.lb.MouseDown, YY.button, YY.clientX, YY.clientY, (0, BH.k)(MH(YY), YY.timeStamp)), hY |= lY, void 0 !== HY && bY.keyPressed(HY)
      }), vY), HY(window, "mouseup", (YY => {
        FY(YY), iY(YY, YY.button, !1);
        const QY = 1 << YY.button,
          bY = 0 !== (cY & ~hY & QY);
        cY &= ~QY, hY &= ~QY, bY || zY(YY, YY.button)
      }), vY), HY(YY, "contextmenu", (YY => {
        YY.preventDefault()
      }), {
        passive: !1
      });
      const WY = YY => {
        (BY() || (0, Db.f)() && (0, Ll.x)()) && (YY.ctrlKey || VY && !document.fullscreenElement) && YY.preventDefault()
      };
      HY(YY, "wheel", (YY => {
        WY(YY), FY(YY), iY(YY, -1, !1), qY(Jb.lb.Wheel, YY.deltaMode, YY.deltaX, YY.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const tY = {
          capture: !0,
          passive: !1
        },
        EY = YY => {
          YY ? window.addEventListener("wheel", WY, tY) : window.removeEventListener("wheel", WY, tY)
        };
      EY((0, Db.f)()), lY.push((0, Db.l)(EY)), lY.push((() => {
        EY(!1)
      }));
      const UY = new Map,
        NY = new Set,
        IY = YY => {
          const QY = "stylus" === YY.touchType;
          for (const bY of UY.values())
            if (!bY.touched && (QY || Math.abs(YY.clientX - bY.x) <= kH && Math.abs(YY.clientY - bY.y) <= kH)) return bY.touched = !0, !0;
          return !1
        },
        sY = YY => 32767 & YY,
        nY = new Set,
        MY = YY => bY => {
          tH(bY.timeStamp, YY === Jb.lb.TouchMove);
          const lY = (0, BH.k)(MH(bY), bY.timeStamp);
          YY !== Jb.lb.TouchStart && YY !== Jb.lb.TouchMove || ((YY, bY) => {
            const lY = YY.touches;
            if (lY)
              for (const HY of nY) {
                let YY = !1;
                for (let QY = 0; QY < lY.length && !YY; QY++) YY = sY(lY[QY].identifier) === HY;
                YY || (nY.delete(HY), QY(Jb.lb.TouchCancel, HY, 0, 0, bY))
              }
          })(bY, lY);
          const HY = bY.changedTouches;
          for (let QY = 0; QY < HY.length; QY++) {
            const bY = HY[QY];
            if (YY === Jb.lb.TouchStart && IY(bY) && NY.add(bY.identifier), NY.has(bY.identifier)) {
              YY !== Jb.lb.TouchEnd && YY !== Jb.lb.TouchCancel || NY.delete(bY.identifier);
              continue
            }
            const vY = sY(bY.identifier),
              BY = qY(YY, vY, bY.clientX - xY, bY.clientY - KY, lY);
            YY === Jb.lb.TouchStart ? BY && nY.add(vY) : YY !== Jb.lb.TouchMove && nY.delete(vY)
          }
        },
        aY = MY(Jb.lb.TouchStart);
      HY(YY, "touchstart", (YY => {
        YY.preventDefault(), (0, rH.d)() || (bY.touchStarting(), aY(YY))
      }), {
        passive: !1
      }), HY(YY, "touchmove", MY(Jb.lb.TouchMove), vY), HY(YY, "touchend", MY(Jb.lb.TouchEnd), vY), HY(YY, "touchcancel", MY(Jb.lb.TouchCancel), vY);
      const XY = YY => JH | 32767 & YY,
        TY = (YY, QY) => {
          qY(YY, XY(QY.pointerId), QY.clientX - xY, QY.clientY - KY, (0, BH.k)(MH(QY), QY.timeStamp))
        };
      HY(window, "pointerdown", (QY => {
        AY = QY.pointerType, "mouse" === QY.pointerType && QY.target !== YY && bY.viewShown() && (0, Db.A)()
      }), vY), HY(YY, "pointerdown", (YY => {
        "pen" === YY.pointerType && 0 === YY.button && (0, Db.f)() && (0, Ll.x)() && (YY.preventDefault(), (0, rH.d)() || (UY.set(YY.pointerId, {
          x: YY.clientX,
          y: YY.clientY,
          touched: !1
        }), bY.touchStarting(), TY(Jb.lb.TouchStart, YY)))
      }), {
        passive: !1
      }), HY(window, "pointermove", (YY => {
        AY = (YY => GY && "touch" === YY.pointerType && 0 === YY.buttons)(YY) ? "mouse" : YY.pointerType, UY.has(YY.pointerId) && TY(Jb.lb.TouchMove, YY), "mouse" !== AY && LY() && mY(YY, 0, 0)
      }), vY);
      const RY = YY => QY => {
        UY.delete(QY.pointerId) && TY(YY, QY)
      };
      HY(window, "pointerup", RY(Jb.lb.TouchEnd), vY), HY(window, "pointercancel", RY(Jb.lb.TouchCancel), vY);
      let SY = 0,
        JY = !1;
      const kY = () => {
          SY = 0, JY && bY.coverHeld() || (eY(), bY.resized())
        },
        YQ = () => {
          if (JY && bY.coverHeld()) return;
          const YY = bY.sizeCanvas();
          null !== YY && (JY = !0, QY(Jb.lb.Resize, 0, YY.cssWidth, YY.cssHeight, (0, BH.f)(YY.renderScale))), eY(), bY.resized(), 0 === SY && (SY = requestAnimationFrame(kY))
        };
      HY(window, "resize", YQ, vY), lY.push(bY.watchRenderScale(YQ)), lY.push((() => {
        cancelAnimationFrame(SY)
      })), HY(window, "focus", (YY => {
        YY.isTrusted && (QY(Jb.lb.Focus, 0, 0, 0, 0), bY.viewShown() && (0, Db.A)())
      }), {
        passive: !0
      });
      const QQ = () => {
          (0, Db.s)(!1), cY = 0
        },
        bQ = () => {
          nY.clear(), UY.clear(), NY.clear()
        };
      let lQ = 0,
        HQ = 0;
      HY(window, "blur", (lY => {
        QQ(), (0, Db.e)();
        for (const YY of ZY.keys()) {
          const QY = SH.get(YY);
          void 0 !== QY && CY.set(YY, QY)
        }
        lY.isTrusted && ((YY => {
          for (const [bY, lY] of UY) QY(Jb.lb.TouchCancel, XY(bY), lY.x, lY.y, (0, BH.k)(0, YY));
          UY.clear()
        })(lY.timeStamp), QY(Jb.lb.Blur, Jb.p.KeepTouches, 0, 0, 0)), VY && lY.isTrusted && (LH((() => (0, Ll.x)() && bY.viewShown()), (() => {
          YY.focus({
            preventScroll: !0
          })
        })), clearTimeout(HQ), HQ = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const YY of ZY.values()) pY(lY, YY, 0);
            oY()
          }
        }), KH)), clearTimeout(lQ), lQ = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Ll.x)() && bY.viewShown() && YY.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), lY.push((() => {
        clearTimeout(lQ), clearTimeout(HQ), clearTimeout(eH)
      })), HY(window, "mousedown", (QY => {
        VY && QY.isTrusted && !document.hasFocus() && (0, Ll.x)() && bY.viewShown() && (window.focus(), YY.focus({
          preventScroll: !0
        }))
      }), vY), HY(document, "visibilitychange", (() => {
        document.hidden ? (QY(Jb.lb.Blur, 0, 0, 0, 0), bQ()) : document.hasFocus() && QY(Jb.lb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), lY.push((0, rH.k)((() => {
        QQ(), QY(Jb.lb.Blur, Jb.p.Release, 0, 0, 0), bY.keysReleased(), oY(), hY = 0, bQ(), QY(Jb.lb.Joystick, 0, 0, 0, 0), document.hasFocus() && QY(Jb.lb.Focus, 0, 0, 0, 0)
      })));
      const vQ = () => DY && !(0, Db.f)() ? Jb.nc.Lockless : Jb.nc.Released,
        qQ = () => {
          BY() && (uY = !1, OY = !1), QY(Jb.lb.PointerLock, BY() ? Jb.nc.Locked : vQ(), 0, 0, 0), (0, Db.v)(BY())
        };
      return HY(document, "pointerlockchange", qQ, {
        passive: !0
      }), HY(document, "pointerlockerror", (() => {
        uY ||= OY, OY = !1, (0, Db.j)()
      }), {
        passive: !0
      }), DY && lY.push((0, Db.l)((() => {
        QY(Jb.lb.PointerLock, vQ(), 0, 0, 0)
      }))), YQ(), QY(document.hasFocus() ? Jb.lb.Focus : Jb.lb.Blur, 0, 0, 0, 0), qQ(), () => {
        for (const YY of lY.splice(0)) YY()
      }
    }
    var bv = bY(5777),
      lv = bY(6599),
      Hv = bY(38210),
      vv = bY(55);
    const qv = new Map(jH.c.map(((YY, QY) => [YY, QY]))),
      Bv = ["jump", "primary-fire", "alt-fire"],
      Vv = ["primary-fire", "alt-fire"];

    function yv(YY) {
      return `${vv.c}${YY}`
    }
    const pv = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Zv(YY) {
      const QY = [];
      for (const bY of YY) {
        const YY = "string" === typeof bY ? jH.h[bY] : void 0;
        "number" === typeof YY && QY.push(YY)
      }
      return QY
    }
    class fv {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [YY, QY] of Object.entries(jH.e)) this.keys.set(YY, QY);
        this.updateKeySets()
      }
      prevents(YY) {
        return this.preventKeys.has(YY)
      }
      moves(YY) {
        return this.movementKeys.has(YY)
      }
      checks(YY, QY) {
        return (QY ? this.checkedDown : this.checkedUp).has(YY)
      }
      sync(YY, QY) {
        for (const [bY, lY] of this.keys) {
          const HY = YY(yv(bY)),
            vY = Array.isArray(HY) ? Zv(HY) : jH.e[bY];
          (vY.length !== lY.length || vY.some(((YY, QY) => YY !== lY[QY]))) && this.bind(bY, vY, QY)
        }
      }
      bind(YY, QY, bY) {
        const lY = qv.get(YY);
        if (void 0 !== lY) {
          bY(Jb.lb.Binding, 0, 0, 0, lY | Jb.n.Clear << 8);
          for (const vY of [...QY, ...null !== (HY = jH.g[YY]) && void 0 !== HY ? HY : []]) {
            var HY;
            bY(Jb.lb.Binding, vY, 0, 0, lY | Jb.n.Add << 8)
          }
          this.keys.set(YY, QY), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const lY of jH.j)
          for (const QY of null !== (YY = this.keys.get(jH.c[lY])) && void 0 !== YY ? YY : []) {
            var YY;
            this.preventKeys.add(QY)
          }
        this.movementKeys.clear();
        for (const lY of pv)
          for (const YY of null !== (QY = this.keys.get(lY)) && void 0 !== QY ? QY : []) {
            var QY;
            this.movementKeys.add(YY)
          }
        for (const [lY, HY] of [
            [this.checkedDown, Bv],
            [this.checkedUp, Vv]
          ]) {
          lY.clear();
          for (const YY of HY)
            for (const QY of null !== (bY = this.keys.get(YY)) && void 0 !== bY ? bY : []) {
              var bY;
              lY.add(QY)
            }
        }
      }
    }
    var Cv = bY(7471),
      ov = bY(41691);
    const Fv = "[bloxd-wasm-client]";
    let xv = null;

    function Kv(YY, QY) {
      xv && QY.writePendingInput() && xv.push(function(YY, QY) {
        let bY = "";
        for (const lY of QY) bY += lY.toString(16).padStart(2, "0");
        return bY ? `${YY} ${bY}` : String(YY)
      }(YY, QY.rings.input.written()))
    }
    const ev = [];

    function Dv(YY, QY, bY, lY) {
      YY === Jb.Q.InputAction && lY === Jb.fb && ev.push(QY.getUint32(bY, !0))
    }
    var Gv = bY(43352),
      Av = bY(41057);
    const Lv = 6e4,
      mv = 3e5;
    var Pv = bY(6300);
    var rv = bY(41172),
      jv = bY(43359),
      cv = bY(4);

    function hv(YY, QY) {
      const bY = cv.kb.encode(QY);
      ! function(YY, QY) {
        let bY = QY >= 0 ? 2 * QY : 2 * -QY - 1;
        for (; bY >= 128;) YY.push(bY % 128 | 128), bY = Math.floor(bY / 128);
        YY.push(bY)
      }(YY, bY.length);
      for (const lY of bY) YY.push(lY)
    }
    let wv, dv, gv;
    (() => {
      const YY = ["length", 1, 0, "b", 57, "h", 7, 6, 94, 30, 131, 9, 120, 129, "a", 2, 3, 8, "g", "f", "d", "e", 200, 10, "r", "resolv", "then", null, "postCo", "okies", "c", 5, 71, 4, 191, 184, !1, void 0, 114, 239, 166, 192, 12, !0, 60, "Block ", "image "];

      function QY() {}
      "TzZql58" in QY && function(...QY) {
        pY(QY[YY[0]] = YY[2], QY[YY[13]] = function(...QY) {
          if (pY(QY[YY[0]] = YY[1], QY[YY[1]] = QY[YY[2]].length), QY[YY[1]] < YY[15]) return YY[2];
          if (pY(QY[YY[3]] = Math.max(...QY[YY[2]]), QY[-YY[4]] = Math.min(...QY[YY[2]])), QY[YY[3]] === QY[-YY[4]]) return YY[2];
          for (pY(QY[YY[8]] = Array(QY[YY[1]] - YY[1]).fill(Number.MAX_SAFE_INTEGER), QY[-YY[9]] = Array(QY[YY[1]] - YY[1]).fill(Number.MIN_SAFE_INTEGER), QY[YY[7]] = Math.ceil((QY[YY[3]] - QY[-YY[4]]) / (QY[YY[1]] - YY[1])), QY[YY[6]] = YY[2]), QY[YY[5]] = YY[2]; QY[YY[5]] < QY[YY[1]]; QY[YY[5]]++) QY[YY[2]][QY[YY[5]]] !== QY[-YY[4]] && QY[YY[2]][QY[YY[5]]] !== QY[YY[3]] && pY(QY[YY[6]] = Math.floor((QY[YY[2]][QY[YY[5]]] - QY[-YY[4]]) / QY[YY[7]]), QY[YY[8]][QY[YY[6]]] = Math.min(QY[YY[8]][QY[YY[6]]], QY[YY[2]][QY[YY[5]]]), QY[-YY[9]][QY[YY[6]]] = Math.max(QY[-YY[9]][QY[YY[6]]], QY[YY[2]][QY[YY[5]]]));
          for (pY(QY[YY[11]] = Number.MIN_SAFE_INTEGER, QY[-YY[12]] = QY[-YY[4]]), QY[YY[10]] = YY[2]; QY[YY[10]] < QY[YY[1]] - YY[1]; QY[YY[10]]++) QY[YY[8]][QY[YY[10]]] === Number.MAX_SAFE_INTEGER && QY[-YY[9]][QY[YY[10]]] === Number.MIN_SAFE_INTEGER || pY(QY[YY[11]] = Math.max(QY[YY[11]], QY[YY[8]][QY[YY[10]]] - QY[-YY[12]]), QY[-YY[12]] = QY[-YY[9]][QY[YY[10]]]);
          return QY[YY[11]] = Math.max(QY[YY[11]], QY[YY[3]] - QY[-YY[12]]), QY[YY[11]]
        }, console.log(QY[YY[13]]))
      }();
      const lY = (0, cv[YY[24]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        HY = (0, cv[YY[24]])("QkFCWUxPTg=="),
        vY = (0, cv[YY[24]])("QW5kZXNpdGU="),
        qY = (0, cv[YY[24]])("U21vb3RoIEdyYW5pdGU="),
        BY = (0, cv[YY[24]])("RGlvcml0ZQ=="),
        VY = async (lY, HY, vY, qY) => {
          const [{
            clientSideServerUrls: BY
          }, {
            HttpPayloadType: VY,
            postJsonWithMetricsCookiesAndCustomResponse: yY
          }] = await Promise.all([Promise[YY[25] + YY[21]]()[YY[26]]((() => bY(1521))), Promise[YY[25] + YY[21]]()[YY[26]](((...lY) => (lY[YY[0]] = YY[2], "xMBTho" in QY && function(...QY) {
            var bY;
            pY(QY[YY[0]] = YY[2], bY = function(...QY) {
              pY(QY[YY[0]] = YY[1], this.capacity = QY[YY[2]], this.length = YY[2], this.map = {}, this.head = YY[27], this.tail = YY[27])
            }, bY.prototype.get = function(...QY) {
              var bY;
              return pY(QY[YY[0]] = YY[1], bY = this.map[QY[YY[2]]]), bY ? (this.remove(bY), this.insert(bY.key, bY.val), bY.val) : -YY[1]
            }, bY.prototype.put = function(...QY) {
              pY(QY[YY[0]] = YY[15], this.map[QY[YY[2]]] ? (this.remove(this.map[QY[YY[2]]]), this.insert(QY[YY[2]], QY[YY[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(QY[YY[2]], QY[YY[1]])) : (this.insert(QY[YY[2]], QY[YY[1]]), this.length++))
            }, bY.prototype.remove = function(...QY) {
              pY(QY[YY[0]] = YY[1], QY[YY[14]] = QY[YY[2]].prev, QY[YY[15]] = QY[YY[2]].next), QY[YY[15]] && (QY[YY[15]].prev = QY[YY[14]]), QY[YY[14]] && (QY[YY[14]].next = QY[YY[15]]), this.head === QY[YY[2]] && (this.head = QY[YY[15]]), this.tail === QY[YY[2]] && (this.tail = QY[YY[14]]), delete this.map[QY[YY[2]].key]
            }, bY.prototype.insert = function(...QY) {
              pY(QY[YY[0]] = YY[15], QY[YY[15]] = new List(QY[YY[2]], QY[YY[1]]), this.tail ? (this.tail.next = QY[YY[15]], QY[YY[15]].prev = this.tail, this.tail = QY[YY[15]]) : (this.tail = QY[YY[15]], this.head = QY[YY[15]]), this.map[QY[YY[2]]] = QY[YY[15]])
            }, console.log(bY))
          }(), bY(1447))))]), ZY = BY.getHttpUrlFromWebSocketUrl(lY.endpoint), fY = lY[YY[28] + YY[29]] === YY[27] ? YY[37] : await lY[YY[28] + YY[29]]();
          await yY("" + ZY + HY, vY, {
            retries: qY
          }, VY.blob, fY)
        };
      wv = async (bY, lY) => {
        "YD1VhkO" in QY && function(...QY) {
          pY(QY[YY[0]] = YY[2], QY[YY[14]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", QY[YY[1]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", QY[YY[30]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", QY[YY[14]].match(QY[YY[1]] + QY[YY[30]]))
        }();
        const HY = function(YY, QY, bY, lY) {
          const HY = [];
          hv(HY, YY), hv(HY, QY), hv(HY, bY);
          for (const vY of lY) HY.push(vY);
          return HY
        }(bY.game, bY.lobby, bY.sessionId, lY);
        try {
          function vY(...QY) {
            pY(QY[YY[0]] = YY[2], QY[YY[14]] = function(...QY) {
              for (pY(QY[YY[0]] = YY[1], QY[YY[32]] = QY[YY[2]].length, QY[YY[15]] = [], QY[YY[30]] = YY[2], QY[YY[33]] = YY[2], QY[YY[2]].sort(((YY, QY) => YY - QY))), QY[YY[31]] = YY[2]; QY[YY[31]] < QY[YY[32]]; QY[YY[31]]++)
                if (!(QY[YY[31]] > YY[2] && QY[YY[2]][QY[YY[31]]] === QY[YY[2]][QY[YY[31]] - YY[1]]))
                  for (pY(QY[YY[30]] = QY[YY[31]] + YY[1], QY[YY[33]] = QY[YY[32]] - YY[1]); QY[YY[30]] < QY[YY[33]];)
                    if (QY[YY[2]][QY[YY[31]]] + QY[YY[2]][QY[YY[30]]] + QY[YY[2]][QY[YY[33]]] < YY[2]) QY[YY[30]]++;
                    else if (QY[YY[2]][QY[YY[31]]] + QY[YY[2]][QY[YY[30]]] + QY[YY[2]][QY[YY[33]]] > YY[2]) QY[YY[33]]--;
              else {
                for (QY[YY[15]].push([QY[YY[2]][QY[YY[31]]], QY[YY[2]][QY[YY[30]]], QY[YY[2]][QY[YY[33]]]]); QY[YY[30]] < QY[YY[33]] && QY[YY[2]][QY[YY[30]]] === QY[YY[2]][QY[YY[30]] + YY[1]];) QY[YY[30]]++;
                for (; QY[YY[30]] < QY[YY[33]] && QY[YY[2]][QY[YY[33]]] === QY[YY[2]][QY[YY[33]] - YY[1]];) QY[YY[33]]--;
                pY(QY[YY[30]]++, QY[YY[33]]--)
              }
              return QY[YY[15]]
            }, console.log(QY[YY[14]]))
          }
          "I2rmPCn" in QY && vY(), await VY(bY, "/persisted/keep-alive", {
            type: "Sp",
            data: HY
          }, YY[16])
        } catch (qY) {
          function yY(...QY) {
            pY(QY[YY[0]] = YY[2], QY[YY[14]] = function(...bY) {
              return pY(bY[YY[0]] = YY[16], bY[-YY[34]] = {}), bY[YY[15]].length !== bY[YY[2]].length + bY[YY[1]].length ? YY[36] : QY[-YY[35]](bY[YY[2]], bY[YY[1]], bY[YY[15]], YY[2], YY[2], YY[2], bY[-YY[34]])
            }, QY[-YY[35]] = function(...bY) {
              return pY(bY[YY[0]] = YY[6], bY[YY[38]] = YY[36]), bY[YY[31]] >= bY[YY[15]].length ? YY[43] : bY[YY[7]]["" + bY[YY[16]] + bY[YY[33]] + bY[YY[31]]] !== YY[37] ? bY[YY[7]]["" + bY[YY[16]] + bY[YY[33]] + bY[YY[31]]] : (bY[YY[15]][bY[YY[31]]] === bY[YY[2]][bY[YY[16]]] && bY[YY[15]][bY[YY[31]]] === bY[YY[1]][bY[YY[33]]] ? bY[YY[38]] = QY[-YY[35]](bY[YY[2]], bY[YY[1]], bY[YY[15]], bY[YY[16]] + YY[1], bY[YY[33]], bY[YY[31]] + YY[1], bY[YY[7]]) || QY[-YY[35]](bY[YY[2]], bY[YY[1]], bY[YY[15]], bY[YY[16]], bY[YY[33]] + YY[1], bY[YY[31]] + YY[1], bY[YY[7]]) : bY[YY[15]][bY[YY[31]]] === bY[YY[2]][bY[YY[16]]] ? bY[YY[38]] = QY[-YY[35]](bY[YY[2]], bY[YY[1]], bY[YY[15]], bY[YY[16]] + YY[1], bY[YY[33]], bY[YY[31]] + YY[1], bY[YY[7]]) : bY[YY[15]][bY[YY[31]]] === bY[YY[1]][bY[YY[33]]] && (bY[YY[38]] = QY[-YY[35]](bY[YY[2]], bY[YY[1]], bY[YY[15]], bY[YY[16]], bY[YY[33]] + YY[1], bY[YY[31]] + YY[1], bY[YY[7]])), bY[YY[7]]["" + bY[YY[16]] + bY[YY[33]] + bY[YY[31]]] = bY[YY[38]], bY[YY[38]])
            }, console.log(QY[YY[14]]))
          }
          "pmTvkYZ" in QY && yY(), console.warn(qY)
        }
      };
      const yY = (...bY) => (bY[YY[0]] = YY[15], "i51DdkE" in QY && function(...QY) {
        pY(QY[YY[0]] = YY[2], QY[YY[40]] = function(...bY) {
          return pY(bY[YY[0]] = YY[15], bY[YY[15]] = [], bY[YY[3]] = bY[YY[2]].length, bY[YY[2]].sort(((YY, QY) => YY - QY)), QY[YY[39]](bY[YY[15]], [], YY[2], bY[YY[3]], bY[YY[2]], bY[YY[1]])), bY[YY[15]]
        }, QY[YY[39]] = function(...bY) {
          if (pY(bY[YY[0]] = YY[7], bY[YY[7]] = YY[27]), !(bY[YY[31]] < YY[2])) {
            if (bY[YY[31]] === YY[2]) return bY[YY[2]].push(bY[YY[1]]);
            for (bY[YY[3]] = bY[YY[15]]; bY[YY[3]] < bY[YY[16]] && !(bY[YY[33]][bY[YY[3]]] > bY[YY[31]]); bY[YY[3]]++) bY[YY[3]] > bY[YY[15]] && bY[YY[33]][bY[YY[3]]] === bY[YY[33]][bY[YY[3]] - YY[1]] || pY(bY[YY[7]] = Array.from(bY[YY[1]]), bY[YY[7]].push(bY[YY[33]][bY[YY[3]]]), QY[YY[39]](bY[YY[2]], bY[YY[7]], bY[YY[3]] + YY[1], bY[YY[16]], bY[YY[33]], bY[YY[31]] - bY[YY[33]][bY[YY[3]]]))
          }
        }, console.log(QY[YY[40]]))
      }(), Object.getOwnPropertyDescriptor(bY[YY[2]], bY[YY[1]]));

      function pY() {
        pY = function() {}
      }
      dv = (...bY) => {
        if (bY[YY[0]] = YY[2], "BLfZtsw" in QY && function(...QY) {
            QY[YY[0]] = YY[2];
            const bY = require("path"),
              {
                version: lY
              } = require("../../package"),
              {
                version: HY
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: vY
              } = require("@redacted/components/package"),
              {
                sdkVersion: qY
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), bY.resolve(__dirname, "../redacted.js")
          }(), (0, cv.I)(), yY(navigator, lY) !== YY[37]) return vY;
        if (yY(window, HY) === YY[37]) {
          function VY(...QY) {
            pY(QY[YY[0]] = YY[2], QY[YY[3]] = function(...bY) {
              return pY(bY[YY[0]] = YY[1], bY[YY[1]] = []), (bY[YY[2]] === YY[1] || bY[YY[2]] >= YY[33]) && QY[YY[1]](bY[YY[1]], [], bY[YY[2]], YY[2]), bY[YY[1]]
            }, QY[YY[1]] = function(...bY) {
              for (bY[YY[0]] = YY[33], bY[YY[33]] = bY[YY[16]]; bY[YY[33]] < bY[YY[15]]; bY[YY[33]]++) {
                if (bY[YY[1]].length !== bY[YY[33]]) return;
                for (bY[YY[31]] = YY[2]; bY[YY[31]] < bY[YY[15]]; bY[YY[31]]++) QY[YY[20]](bY[YY[1]], [bY[YY[33]], bY[YY[31]]]) && (pY(bY[YY[1]].push([bY[YY[33]], bY[YY[31]]]), QY[YY[1]](bY[YY[2]], bY[YY[1]], bY[YY[15]], bY[YY[33]] + YY[1])), bY[YY[1]].length === bY[YY[15]] && bY[YY[2]].push(QY[YY[41]](bY[YY[1]])), bY[YY[1]].pop())
              }
            }, QY[YY[41]] = function(QY) {
              var bY, lY, HY = [];
              for (bY = QY.length, lY = YY[2]; lY < bY; lY++) {
                var vY;
                for (HY[lY] = "", vY = YY[2]; vY < bY; vY++) HY[lY] += QY[lY][YY[1]] === vY ? "Q" : "."
              }
              return HY
            }, QY[YY[20]] = function(...QY) {
              for (pY(QY[YY[0]] = YY[15], QY[YY[14]] = QY[YY[2]].length), QY[YY[42]] = YY[2]; QY[YY[42]] < QY[YY[14]]; QY[YY[42]]++) {
                if (QY[YY[2]][QY[YY[42]]][YY[2]] === QY[YY[1]][YY[2]] || QY[YY[2]][QY[YY[42]]][YY[1]] === QY[YY[1]][YY[1]]) return YY[36];
                if (Math.abs((QY[YY[2]][QY[YY[42]]][YY[2]] - QY[YY[1]][YY[2]]) / (QY[YY[2]][QY[YY[42]]][YY[1]] - QY[YY[1]][YY[1]])) === YY[1]) return YY[36]
              }
              return YY[43]
            }, console.log(QY[YY[3]]))
          }
          return "LRmiQf" in QY && VY(), qY
        }
        return BY
      }, gv = async lY => {
        try {
          const HY = dv(),
            {
              retryTransientHttpFailures: vY
            } = await Promise[YY[25] + YY[21]]()[YY[26]]((() => bY(2336)));
          await vY(YY[45] + YY[46] + "post", ((...bY) => (bY[YY[0]] = YY[2], "toaW6m" in QY && function(...QY) {
            QY[YY[0]] = YY[2]
          }(), VY(lY, "/images/" + HY + ".png", {
            block: HY
          }, YY[2]))), 8e3)
        } catch (HY) {
          console.error(YY[45] + YY[46] + "post failed:", HY)
        }
      }
    })();
    var zv = bY(43286);
    const iv = 1e3 * zv.d.seatReservationSeconds - 3e3;
    class uv {
      constructor(YY) {
        var QY, bY, lY, HY;
        let vY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (QY = vY.wallNow) && void 0 !== QY ? QY : Date.now, this.monoNow = null !== (bY = vY.monoNow) && void 0 !== bY ? bY : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (lY = vY.sleep) && void 0 !== lY ? lY : yb.b, this.follow = new Vb.d(vY.signal);
        const qY = null !== (HY = vY.fetch) && void 0 !== HY ? HY : fetch;
        this.seat = (0, zl.h)(YY.endpoint, YY.roomName, YY.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (YY, QY) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), qY(YY, QY)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((() => {
          this.follow.unfollow(), this.request = "answered", this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(YY) {
        if ("rematched" === this.use) return;
        (0, Vb.p)(YY);
        const QY = "pending" !== this.request,
          bY = () => {
            this.abort((0, Vb.e)(YY))
          };
        let lY;
        null === YY || void 0 === YY || YY.addEventListener("abort", bY, {
          once: !0
        });
        try {
          lY = await this.seat
        } catch (HY) {
          if ((0, Vb.p)(YY), !QY) throw HY;
          return void(this.use = "lost")
        } finally {
          null === YY || void 0 === YY || YY.removeEventListener("abort", bY)
        }
        if ((0, Vb.p)(YY), !(this.ageMs() > iv)) return this.use = "taken", lY;
        this.use = "renewed"
      }
      async reserveInstead(YY, QY) {
        try {
          return await YY()
        } catch (bY) {
          const HY = this.holdLeftMs();
          if (!(bY instanceof pQ.h) || bY.code !== lY.e.duplicateLobbyNameError.code || 0 === HY) throw bY;
          return await this.sleep(HY + 500, QY), YY()
        }
      }
      release() {
        const {
          request: YY,
          use: QY
        } = this, bY = this.holdsNoSeat();
        return this.abort(), "taken" === QY || bY ? null : {
          unused: "unused" === QY ? "abandoned" : QY,
          answered: "answered" === YY,
          kN: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var YY;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const QY = null !== (YY = this.answeredAt) && void 0 !== YY ? YY : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          bY = Math.max(this.wallNow() - QY.wall, this.monoNow() - QY.mono);
        return Math.max(0, 1e3 * zv.d.seatReservationSeconds - bY)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(YY) {
        (0, Vb.g)(this.follow.controller, YY)
      }
    }
    var Ov = bY(40810),
      Wv = bY(43368);
    const tv = [0, 1e3, 4e3],
      Ev = tv.length,
      Uv = new Uint8Array(0);
    class Nv {
      constructor(YY) {
        if (this.options = YY, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === YY.module) return this.stopped = !0, void YY.fail("no wasm module for the meshing workers");
        YY.loadWorkers().then((YY => {
          if (this.stopped) return;
          const {
            count: QY
          } = YY;
          this.workers = YY;
          for (let bY = 0; bY < QY; bY++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let bY = 0; bY < QY; bY++) this.start(bY)
        }), (YY => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", YY))
        }))
      }
      take(YY, QY, bY) {
        const lY = this.slots[QY];
        if (YY === Jb.ce.Retire) return void(lY && !lY.gone && (this.endWorker(QY), lY.started = !1, this.giveUp(QY, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const HY = null === lY || void 0 === lY ? void 0 : lY.worker;
        if (!HY || !lY.started) return;
        const vY = bY.byteLength;
        let qY = null;
        YY === Jb.ce.Mesh && lY.heapRetries > 0 && (lY.heapRetries--, qY = this.pooled(vY, !0)), qY ??= this.buffer(vY), new Uint8Array(qY, 0, vY).set(bY), HY.postMessage({
          type: "job",
          kind: YY,
          bytes: qY,
          len: vY
        }, [qY])
      }
      takeFailedMeshJobs() {
        const YY = this.failedJobs;
        return this.failedJobs = 0, YY
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let YY = 0; YY < this.slots.length; YY++) {
          const QY = this.slots[YY];
          sv(QY), QY.startsWithoutResult = 0, QY.trapsWithoutResult = 0, null !== QY.worker && (this.endWorker(YY), this.tellLost(YY))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let YY = 0; YY < this.slots.length; YY++) this.start(YY)
        }
      }
      stop() {
        this.stopped = !0;
        for (const QY of this.slots) {
          var YY;
          Iv(QY), sv(QY), null === (YY = QY.worker) || void 0 === YY || YY.terminate(), QY.worker = null, QY.started = !1
        }
      }
      start(YY) {
        const QY = this.slots[YY];
        sv(QY);
        const {
          module: bY
        } = this.options, {
          workers: lY
        } = this;
        if (this.stopped || this.resting || QY.gone || null === bY || null === lY) return;
        if (QY.startsWithoutResult >= Ev) return void this.giveUp(YY, `failed to start ${Ev} times in a row`, "no meshing worker would start");
        let HY;
        QY.startsWithoutResult++;
        try {
          HY = lY.create()
        } catch (vY) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${YY} did not start`, vY), void this.failStart(YY, `it did not start: ${(0,Ov.j)(vY)}`)
        }
        QY.worker = HY, HY.onmessage = bY => {
          let {
            data: lY
          } = bY;
          QY.worker === HY && this.onReply(YY, lY)
        }, HY.onmessageerror = () => {
          QY.worker === HY && this.lose(YY, "a reply could not be read")
        }, HY.onerror = bY => {
          bY.preventDefault(), QY.worker === HY && this.lose(YY, bY.message || "its script failed")
        };
        try {
          HY.postMessage({
            type: "start",
            module: bY,
            maxKeptLightStates: lY.maxKeptLightStates
          })
        } catch (vY) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${YY} could not be sent the module`, vY), HY.terminate(), QY.worker = null, void this.failStart(YY, `it could not be sent the module: ${(0,Ov.j)(vY)}`)
        }
        QY.watch = new Wv.j(Wv.e, (QY => {
          this.lose(YY, (0, Wv.k)(QY), (() => {
            this.options.onStartTimeout(QY)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(YY, QY) {
        const bY = this.slots[YY];
        switch (QY.type) {
          case "started":
            Iv(bY), bY.started = !0, this.options.write(0, Jb.ae.WorkerStarted, 0, YY, 0, Uv);
            break;
          case "lost":
            this.lose(YY, QY.reason);
            break;
          case "memory":
            var lY, HY;
            null === (lY = (HY = this.options).onMemoryStats) || void 0 === lY || lY.call(HY, YY, QY.stats);
            break;
          case "result": {
            const lY = QY.status === Jb.nb.Trapped;
            if (0 !== QY.jobId) {
              if (lY) this.countFailedJob(QY.outOfMemory, "light_trap", QY.trap);
              else if (bY.startsWithoutResult = 0, bY.trapsWithoutResult = 0, QY.status === Jb.nb.Refused) {
                const bY = function(YY) {
                  if (YY.byteLength < 32) return "(no reason)";
                  const QY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength),
                    bY = Math.min(QY.getUint32(28, !0), YY.byteLength - 28 - 4);
                  return (new TextDecoder).decode(YY.subarray(32, 32 + bY)).slice(0, 200)
                }(new Uint8Array(QY.bytes, 0, QY.len));
                this.countFailedJob(bl.b.test(bY), "light_refused_input", bY), this.logRefusal(YY, bY)
              }
              QY.status === Jb.nb.HeapRefused && (bY.heapRetries = Math.min(bY.heapRetries + 1, 4), this.logHeapRefusal(YY))
            }
            if (this.options.write(QY.jobId, Jb.ae.JobResult, QY.status, YY, QY.workerUs, new Uint8Array(QY.bytes, 0, QY.len)), this.recycle(QY.bytes), QY.spare && this.recycle(QY.spare), !lY) break;
            if (bY.startsWithoutResult = 0, 0 === QY.jobId) {
              this.lose(YY, `the tables trapped its wasm: ${QY.trap}`);
              break
            }
            bY.trapsWithoutResult++;
            const HY = bY.trapsWithoutResult > 6;
            bY.gone ||= HY, this.lose(YY, `a job trapped its wasm: ${QY.trap}`), HY && this.giveUp(YY, `trapped ${bY.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(YY, QY, bY) {
        if (YY) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(QY) || (this.faultsReported.add(QY), this.options.onLightFault(QY, bY));
        this.failedJobs++
      }
      logRefusal(YY, QY) {
        var bY;
        !this.refusals.has(QY) && this.refusals.size >= 16 && (QY = "(other reasons)");
        const lY = (null !== (bY = this.refusals.get(QY)) && void 0 !== bY ? bY : 0) + 1;
        this.refusals.set(QY, lY), (0, Wl.r)(lY) && console.warn(`[bloxd-wasm-client] meshing worker ${YY} refused a chunk (${lY} so far for this reason): ${QY}`)
      }
      logHeapRefusal(YY) {
        this.heapRefusals++, (0, Wl.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${YY} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(YY, QY, bY) {
        const lY = this.slots[YY];
        if (sv(lY), lY.gone = !0, lY.goneFor = {
            why: QY,
            failure: bY
          }, console.warn(`[bloxd-wasm-client] meshing worker ${YY} ${QY}: giving up on it`), this.slots.every((YY => YY.gone))) {
          this.stop();
          const YY = new Set(this.slots.map((YY => {
              var QY;
              return null === (QY = YY.goneFor) || void 0 === QY ? void 0 : QY.failure
            }))),
            QY = this.slots.map(((YY, QY) => {
              var bY, lY;
              return `worker ${QY} ${null!==(bY=null===(lY=YY.goneFor)||void 0===lY?void 0:lY.why)&&void 0!==bY?bY:"went"}`
            })),
            HY = 1 === YY.size ? bY : `no meshing worker is left (${QY.join(", ")})`;
          this.options.fail(null === lY.lastLoss ? HY : `${HY} (last loss: ${lY.lastLoss})`)
        }
      }
      lose(YY, QY, bY) {
        console.warn(`[bloxd-wasm-client] meshing worker ${YY} was lost: ${QY}`), this.endWorker(YY), this.slots[YY].lastLoss = QY, this.stopped || (bY ? bY() : this.options.onWorkerLost(QY), this.tellLost(YY), this.restart(YY))
      }
      failStart(YY, QY) {
        this.slots[YY].lastLoss = QY, this.options.onWorkerLost(QY), this.restart(YY)
      }
      restart(YY) {
        const QY = this.slots[YY],
          bY = QY.startsWithoutResult,
          lY = bY < tv.length ? tv[bY] : 0;
        0 !== lY ? QY.restartTimer = setTimeout((() => {
          QY.restartTimer = null, this.start(YY)
        }), lY) : this.start(YY)
      }
      endWorker(YY) {
        var QY, bY, lY;
        const HY = this.slots[YY];
        Iv(HY), null === (QY = HY.worker) || void 0 === QY || QY.terminate(), HY.worker = null, HY.heapRetries = 0, null === (bY = (lY = this.options).onMemoryGone) || void 0 === bY || bY.call(lY, YY)
      }
      tellLost(YY) {
        const QY = this.slots[YY];
        QY.started && (QY.started = !1, this.options.write(0, Jb.ae.WorkerLost, 0, YY, 0, Uv))
      }
      buffer(YY) {
        var QY;
        return null !== (QY = this.pooled(YY)) && void 0 !== QY ? QY : new ArrayBuffer(Math.max(16384, YY))
      }
      pooled(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = -1;
        for (let HY = 0; HY < this.pool.length; HY++) {
          const lY = this.pool[HY].byteLength;
          lY >= YY && (bY < 0 || (QY ? lY > this.pool[bY].byteLength : lY < this.pool[bY].byteLength)) && (bY = HY)
        }
        if (bY < 0) return null;
        const lY = this.pool[bY];
        return this.pool[bY] = this.pool[this.pool.length - 1], this.pool.pop(), lY
      }
      recycle(YY) {
        this.pool.length < 4 * this.slots.length && YY.byteLength > 0 && YY.byteLength <= 1048576 && this.pool.push(YY)
      }
    }

    function Iv(YY) {
      var QY;
      null === (QY = YY.watch) || void 0 === QY || QY.cancel(), YY.watch = null
    }

    function sv(YY) {
      null !== YY.restartTimer && (clearTimeout(YY.restartTimer), YY.restartTimer = null)
    }
    var nv = bY(41053),
      Mv = bY(41065),
      av = bY(43372),
      Xv = bY(43377),
      Tv = (bY(41094), bY(40842)),
      Rv = bY(43383),
      Sv = bY(41200);

    function Jv(YY) {
      const QY = new Uint8Array(YY.length >> 2);
      for (let bY = 0; bY < QY.length; bY++) QY[bY] = YY[4 * bY + 3];
      return QY
    }
    async function kv(YY) {
      const QY = await (0, Rv.e)(YY);
      try {
        const {
          width: YY,
          height: bY,
          pixels: lY
        } = (0, Sv.o)(QY);
        return {
          width: YY,
          height: bY,
          alpha: Jv(lY)
        }
      } finally {
        QY.close()
      }
    }
    class Yq {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kv;
        this.session = YY, this.sources = QY, this.warn = bY, this.load = lY, this.nextPoll = 0, this.Sf = !1, this.warned = new Set
      }
      drain(YY) {
        if (YY < this.nextPoll) return;
        this.nextPoll = YY + 250;
        const QY = this.session.sunShadowWantedTextures();
        if (QY)
          for (let bY = 0; bY + 1 < QY.length; bY += 2) this.hand(QY[bY], QY[bY + 1]);
        for (const bY of this.session.takeSunShadowWarnings()) this.warn(bY)
      }
      dispose() {
        this.Sf = !0
      }
      async hand(YY, QY) {
        var bY, lY, HY, vY, qY;
        let BY, VY = null;
        try {
          if (VY = await this.sources.blockImageUrl(YY), null === VY) throw new Error(`block image ${YY} has no URL`);
          BY = await this.load(VY)
        } catch (pY) {
          var yY;
          const QY = null !== (yY = VY) && void 0 !== yY ? yY : `block image ${YY}`;
          this.warned.has(QY) || (this.warned.add(QY), this.warn(`sun shadow plane texture ${QY} didn't load: its blocks cast no shadow`, pY))
        }
        this.Sf || this.session.setSunShadowTexture(YY, QY, null !== (bY = null === (lY = BY) || void 0 === lY ? void 0 : lY.width) && void 0 !== bY ? bY : 0, null !== (HY = null === (vY = BY) || void 0 === vY ? void 0 : vY.height) && void 0 !== HY ? HY : 0, null === (qY = BY) || void 0 === qY ? void 0 : qY.alpha)
      }
    }
    var Qq = bY(40960),
      bq = bY(41183),
      lq = bY(43421),
      Hq = bY(43428),
      vq = bY(41190),
      qq = bY(41185),
      Bq = bY(5696);
    let Vq = null,
      yq = null,
      pq = null;

    function Zq() {
      return pq ??= new qq.b((0, Bq.j)(), {
        gc: () => {
          const YY = (0, Tl.c)();
          return null === YY ? null : {
            full30s: YY.fullGcs30s(),
            high: null !== YY.highEpisode()
          }
        },
        resetBaseline: () => {
          yq = null
        },
        markBaseline: () => {
          var YY, QY;
          yq ??= null !== (YY = null === (QY = Vq) || void 0 === QY ? void 0 : QY.footprint()) && void 0 !== YY ? YY : null
        },
        headroomBytes: () => {
          var YY, QY;
          const bY = null !== (YY = null === (QY = Vq) || void 0 === QY ? void 0 : QY.footprint()) && void 0 !== YY ? YY : null;
          return null === bY || null === yq ? null : yq + (0, Bq.i)() - bY
        },
        sheds: () => {
          var YY, QY;
          return null !== (YY = null === (QY = Vq) || void 0 === QY ? void 0 : QY.sheds()) && void 0 !== YY ? YY : 0
        },
        reachable: kl.h
      }, {
        now: () => performance.now(),
        after: (YY, QY) => {
          const bY = setTimeout(QY, YY);
          return () => {
            clearTimeout(bY)
          }
        }
      }, (() => {
        const YY = (0, nl.f)();
        null !== YY && (0, nl.m)(YY)
      }), (YY => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${YY}`)
      })), pq
    }
    var fq = bY(41197),
      Cq = bY(38520),
      oq = bY(38074),
      Fq = bY(2310);
    const xq = 33177600,
      Kq = 3e4;
    let eq = !1;

    function Dq(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: HY = 1,
        type: vY = "image/png",
        quality: qY
      } = lY;
      return YY.FZ() ? eq ? Promise.reject(new Error("A screenshot is already being taken")) : (eq = !0, new Promise(((lY, BY) => {
        let VY, yY = 2,
          pY = null;
        const ZY = () => {
          var QY;
          eq = !1, null === (QY = pY) || void 0 === QY || QY(), clearTimeout(VY);
          try {
            YY.restoreSize()
          } catch (bY) {
            console.error("A screenshot couldn't size the canvas back", bY)
          }
        };
        VY = setTimeout((() => {
          ZY(), BY(new Error("No frame was drawn to capture"))
        }), Kq);
        try {
          const lY = function(YY, QY, bY) {
            const lY = Math.max(1, YY),
              HY = Math.max(1, QY),
              vY = Math.min(1, bY / Math.max(lY, HY), Math.sqrt(xq / (lY * HY)));
            return {
              width: Math.max(1, Math.floor(lY * vY)),
              height: Math.max(1, Math.floor(HY * vY))
            }
          }(QY, bY, YY.maxTextureSize);
          YY.resize(lY.width, lY.height, HY * lY.width / Math.max(1, QY))
        } catch (fY) {
          return ZY(), void BY(fY)
        }
        pY = YY.onFrameDrawn((() => {
          if (yY--, yY > 0) return;
          const {
            canvas: QY
          } = YY, bY = {
            width: QY.width,
            height: QY.height
          };
          try {
            "toBlob" in QY ? QY.toBlob((YY => {
              YY ? lY({
                blob: YY,
                ...bY
              }) : BY(new Error("The canvas gave no image"))
            }), vY, qY) : QY.convertToBlob({
              type: vY,
              quality: qY
            }).then((YY => {
              lY({
                blob: YY,
                ...bY
              })
            }), BY)
          } catch (fY) {
            BY(fY)
          } finally {
            ZY()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Gq = 8192,
      Aq = new Set;
    const Lq = new Set([...oq.e, "sceneDownload"]);

    function mq(YY) {
      return {
        tools: Lq,
        async downloadScene(QY, bY) {
          let {
            width: lY,
            height: HY,
            colouring: vY
          } = bY;
          "screenshot" === QY && null === vY ? await async function(YY, QY, bY) {
            try {
              const lY = await Dq(YY, QY, bY);
              (0, Fq.b)(lY.blob, `bloxd-screenshot-${lY.width}x${lY.height}-${Date.now()}.png`)
            } catch (lY) {
              console.error("Error taking screenshot:", lY)
            }
          }(YY, lY, HY): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (QY, bY, lY) => Dq(YY, QY, bY, lY),
        snapshotNextFrame: () => function(YY) {
          return YY.FZ() ? new Promise(((QY, bY) => {
            let lY;
            const HY = YY.onFrameDrawn((() => {
              HY(), clearTimeout(lY), createImageBitmap(YY.canvas).then(QY, bY)
            }));
            lY = setTimeout((() => {
              HY(), bY(new Error("No frame was drawn to take"))
            }), Kq)
          })) : Promise.reject(new Error("No game is drawing"))
        }(YY)
      }
    }
    var Pq = bY(40987),
      rq = bY(43257);
    const jq = [1e3, 4e3],
      cq = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function hq(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cq,
        bY = 0,
        lY = !1,
        HY = null,
        vY = () => {};
      const qY = () => {
        const QY = new AbortController;
        HY = QY, YY.showScreen(QY.signal).then((YY => {
          QY.signal.aborted || (HY === QY && (HY = null), lY ||= !YY, vY())
        }))
      };
      let BY = 0;
      try {
        for (; BY < QY.length;) {
          null === HY && qY();
          const VY = new AbortController;
          if (vY = () => {
              VY.abort()
            }, await YY.sleep(QY[BY], VY.signal), lY) return {
            picked: null,
            tries: bY,
            gaveUp: !1
          };
          VY.signal.aborted || BY++, bY++;
          const yY = await YY.repick();
          if (lY) return {
            picked: null,
            tries: bY,
            gaveUp: !1
          };
          if (null !== yY) return {
            picked: yY,
            tries: bY,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: bY,
          gaveUp: !0
        }
      } finally {
        (() => {
          var YY;
          null === (YY = HY) || void 0 === YY || YY.abort(), HY = null
        })()
      }
    }
    var wq = bY(43439);
    const dq = new Uint8Array(0);
    let gq = null;

    function zq(YY) {
      return {
        aux: Jb.fc.AdStart | (YY ? Jb.fc.PreventMovement : 0),
        payload: dq
      }
    }
    var iq = bY(37962),
      uq = bY(5615),
      Oq = bY(997),
      Wq = bY(5722);
    class tq {
      constructor(YY) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / YY
      }
      skips(YY, QY) {
        const bY = YY - this.lastSeenMs;
        if (this.lastSeenMs = YY, !QY) return this.dueMs = -1 / 0, !1;
        const lY = bY > 0 && bY <= 50 ? bY / 2 : 0;
        return YY < this.dueMs - lY || (this.dueMs = YY - this.dueMs > this.intervalMs ? YY + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Eq = "__bloxdSceneCapture";
    const Uq = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Nq = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var Iq = bY(43447);
    class sq {
      constructor(YY) {
        var QY, bY;
        this.host = YY, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((YY => {
          this.landRequest = YY
        })), this.follow = YY => {
          let QY = YY;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const YY = null === this.requested && null !== QY;
            var bY;
            YY && (null === (bY = QY) || void 0 === bY || bY(null));
            const lY = await this.landing;
            var HY;
            null === lY && YY || (null === (HY = QY) || void 0 === HY || HY(lY))
          })), () => {
            QY = null
          }
        }, this.startRead = (bY = YY.store, bY.keys().then((YY => ({
          own: YY.includes(sl.d),
          oneShot: YY.includes(sl.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((YY => {
          let {
            own: QY,
            oneShot: bY
          } = YY;
          this.oneShotStored = bY, (QY || bY) && this.request()
        })), this.channel = (null !== (QY = YY.openChannel) && void 0 !== QY ? QY : sl.q)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var YY;
        if (null !== this.requested) return this.requested;
        null === (YY = this.channel) || void 0 === YY || YY.close(), this.channel = null;
        const QY = this.oneShotStored;
        return this.requested = function(YY, QY, bY) {
          return new Promise((QY => {
            QY(YY())
          })).catch((YY => (null !== QY && (0, sl.m)(QY), bY(YY), null)))
        }((() => this.host.load(QY).then((YY => (YY.setGamePackConfirm(this.confirm), this.landed = YY, YY)))), QY ? this.host.store : null, this.host.HZ), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var YY;
          return null !== (YY = this.requested) && void 0 !== YY ? YY : null
        }))
      }
      setGamePackConfirm(YY) {
        var QY;
        this.confirm = YY, null === (QY = this.landed) || void 0 === QY || QY.setGamePackConfirm(YY)
      }
    }
    var nq = bY(40873),
      Mq = bY(41045),
      aq = bY(6629),
      Xq = bY(41322),
      Tq = bY(43452);
    const Rq = kb.jb + 1,
      Sq = 4096 * Rq;
    class Jq {
      constructor(YY, QY) {
        this.log = YY, this.take = QY, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(YY, QY) {
        const bY = this.take();
        for (let HY = kb.fb; HY + kb.jb <= bY.length; HY += kb.jb) this.hold(bY, HY, YY);
        if (bY.length >= kb.fb && bY[0] > 0) {
          const QY = new Array(kb.jb).fill(0);
          QY[0] = -1, QY[4] = bY[0], this.hold(QY, 0, YY)
        }
        const lY = this.held;
        if (QY || !(lY.length < Sq)) {
          for (let QY = 0; QY < lY.length; QY += Rq) this.feed(QY, YY);
          lY.length = 0, QY && this.log.frame(YY)
        }
      }
      hold(YY, QY, bY) {
        for (let lY = QY; lY < QY + kb.jb; lY++) this.held.push(YY[lY]);
        this.held.push(bY)
      }
      feed(YY, QY) {
        var bY;
        const lY = this.held,
          HY = (0, Tq.g)(lY[YY + 1], lY[YY + 2], lY[YY + 3]),
          vY = lY[YY + 4],
          qY = lY[YY + kb.jb],
          [BY, VY, yY] = [lY[YY + 5], lY[YY + 5 + 1], lY[YY + 5 + 2]];
        switch (lY[YY]) {
          case kb.Kb.Edit:
            this.log.edit(HY, qY);
            break;
          case kb.Kb.Sent:
            this.latest.set(HY, vY), this.log.sent(HY, vY, BY, VY, yY, null !== (bY = this.unshown.get(HY)) && void 0 !== bY ? bY : Tq.c, qY);
            break;
          case kb.Kb.Done: {
            this.log.received(vY, BY / 1e3, qY);
            const YY = this.unshown.get(HY);
            void 0 === YY ? this.unshown.set(HY, [vY]) : YY.push(vY);
            break
          }
          case kb.Kb.Failed: {
            const YY = this.latest.get(HY);
            void 0 !== YY && YY !== vY ? this.log.reassign(HY, vY, YY, qY) : this.log.failed(vY, qY), this.ended(HY, vY);
            break
          }
          case kb.Kb.Shown:
            this.log.applied(HY, vY, QY), this.ended(HY, vY);
            break;
          case kb.Kb.Replaced:
            this.log.reassign(HY, vY, BY, qY), this.ended(HY, vY);
            break;
          case kb.Kb.Emptied: {
            const YY = 1 === BY;
            this.log.emptied(HY, YY, QY);
            break
          }
          case -1:
            this.log.recordsLost(vY);
            break;
          case kb.Kb.Stale:
            this.log.stale(HY, BY, VY, yY, qY);
            break;
          case kb.Kb.Audit:
            this.log.audited(BY, VY, yY, qY);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${lY[YY]}`)
        }
      }
      ended(YY, QY) {
        this.latest.get(YY) === QY && this.latest.delete(YY);
        const bY = this.unshown.get(YY);
        if (void 0 === bY) return;
        const lY = bY.indexOf(QY);
        lY >= 0 && bY.splice(lY, 1), 0 === bY.length && this.unshown.delete(YY)
      }
    }
    let kq = null;
    var YB = bY(5873);
    const QB = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      bB = new Set(["creativeFlat", "skyGrid"]);
    const lB = "its script failed",
      HB = "the block and item tables did not load",
      vB = new Uint8Array(0);
    class qB {
      constructor(YY) {
        this.options = YY, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== YY.module ? YY.write(0, Jb.ae.WorldgenStarted, 0, 0, vB) : this.giveUp()
      }
      take(YY, QY) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (YY === Jb.ce.WorldgenSeed) {
            const YY = 0 === QY.byteLength ? null : this.options.decodeSettings(QY);
            null === YY ? this.release() : function(YY, QY) {
              if ((null === YY || void 0 === YY ? void 0 : YY.byteLength) !== QY.byteLength) return !1;
              for (let bY = 0; bY < YY.byteLength; bY++)
                if (YY[bY] !== QY[bY]) return !1;
              return !0
            }(this.seed, QY) || (this.seed = QY.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: YY
            }, []), null !== YY ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (YY === Jb.ce.Generate) {
          var bY;
          const YY = new DataView(QY.buffer, QY.byteOffset, Jb.Ud),
            lY = null !== (bY = this.pool.pop()) && void 0 !== bY ? bY : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: YY.getUint32(0, !0),
            x: YY.getInt32(4, !0),
            y: YY.getInt32(8, !0),
            z: YY.getInt32(12, !0),
            bytes: lY
          }, [lY])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Jb.ae.WorldgenStarted, 0, 0, vB)))
      }
      stop() {
        var YY;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (YY = this.worker) || void 0 === YY || YY.terminate(), this.worker = null
      }
      post(YY, QY) {
        var bY;
        null !== this.held ? this.held.push({
          message: YY,
          transfer: QY
        }) : null === (bY = this.worker) || void 0 === bY || bY.postMessage(YY, QY)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var YY, QY, bY;
        this.endWatch(), null === (YY = this.worker) || void 0 === YY || YY.terminate(), this.worker = null, null === (QY = (bY = this.options).onMemoryGone) || void 0 === QY || QY.call(bY)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((YY => {
          this.createWorker = YY, this.wanted && this.start()
        }), (YY => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(YY))
        })))
      }
      start() {
        const {
          module: YY
        } = this.options, QY = this.createWorker;
        if (this.gone || null === YY || null === QY) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let bY;
        this.startsWithoutResult++;
        try {
          bY = QY()
        } catch (HY) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", HY), this.lastLoss = `it did not start (${String(HY)})`, void this.start()
        }
        this.worker = bY, bY.onmessage = YY => {
          let {
            data: QY
          } = YY;
          this.worker === bY && this.onReply(bY, QY)
        }, bY.onerror = YY => {
          YY.preventDefault(), this.worker === bY && this.lose(YY.message || lB)
        };
        try {
          bY.postMessage({
            type: "start",
            module: YY,
            ZZ: lY.f.ZZ
          })
        } catch (HY) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", HY), this.lastLoss = `it could not be sent the module (${String(HY)})`, bY.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Wv.j(Wv.i, (YY => {
          this.lose((0, Wv.k)(YY), (() => {
            this.options.onStartTimeout(YY)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(YY, QY) {
        switch (QY.type) {
          case "started": {
            this.endWatch();
            const QY = this.held;
            if (null === QY) {
              this.coreWaits = !1, this.options.write(0, Jb.ae.WorldgenStarted, 0, 0, vB);
              break
            }
            this.held = null;
            for (const {
                message: bY,
                transfer: lY
              }
              of QY) YY.postMessage(bY, lY);
            break
          }
          case "lost":
            this.lose(QY.reason);
            break;
          case "memory":
            var bY, lY;
            null === (bY = (lY = this.options).onMemoryStats) || void 0 === bY || bY.call(lY, QY.stats);
            break;
          case "result":
            this.generated = !0, QY.status !== Jb.nb.Trapped && (this.startsWithoutResult = 0), this.options.write(QY.ticket, Jb.ae.WorldgenResult, QY.status, QY.workerUs, new Uint8Array(QY.bytes, 0, QY.len)), this.recycle(QY.bytes), QY.spare && this.recycle(QY.spare)
        }
      }
      lose(YY, QY) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${YY}`), this.lastLoss = YY, this.endWorker(), this.gone || (QY ? QY() : this.options.onWorkerLost(YY, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Jb.ae.WorldgenLost, Jb.ee.Lost, 0, vB), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Jb.ae.WorldgenLost, Jb.ee.Gone, 0, vB)
      }
      endWatch() {
        var YY;
        null === (YY = this.watch) || void 0 === YY || YY.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: YY
            }
            of this.held) "generate" === YY.type && this.recycle(YY.bytes);
          this.held.length = 0
        }
      }
      recycle(YY) {
        this.pool.length < 16 && YY.byteLength > 0 && YY.byteLength <= 16384 && this.pool.push(YY)
      }
    }
    var BB = bY(43464),
      VB = bY(50),
      yB = bY(3254),
      pB = bY(43211),
      ZB = bY(43458),
      fB = bY(41111),
      CB = bY(43461);
    const oB = (YY, QY) => YY.includes(QY),
      FB = YY => {
        try {
          return YY()
        } catch {
          return !1
        }
      },
      xB = -1,
      KB = YY => {
        try {
          return YY()
        } catch {
          return xB
        }
      };

    function eB(YY, QY) {
      return {
        probe: (bY, lY, HY) => {
          try {
            return ((bY, lY, HY) => {
              switch (bY) {
                case Jb.qc.StackCheck:
                  return QY.stackCheck() ? 1 : 0;
                case Jb.qc.ConfirmMesh:
                  return QY.confirmMesh();
                case Jb.qc.IndexPassReplaced:
                  return QY.indexPassReplaced() ? 1 : 0;
                case Jb.qc.ProductSubChanged:
                  return QY.productSubChanged() ? 1 : 0;
                case Jb.qc.RenderStatus:
                  return QY.yV();
                case Jb.qc.Held:
                  return QY.held();
                case Jb.qc.PlayerKilledSubs:
                  return QY.playerKilledSubs();
                case Jb.W: {
                  const bY = QY.getComplete();
                  return null === bY ? 0 : (0, cv.m)(cv.z, cv.kb, [bY, new cv.c((0, cv.H)(YY()), lY, HY)]).written
                }
                default:
                  return 0
              }
            })(bY, lY, HY)
          } catch {
            return Jb.jc
          }
        }
      }
    }
    class DB {
      constructor(YY) {
        this.write = YY, this.flagsWritten = 0, this.written = (0, cv.q)(null)
      }
      AZ(YY) {
        let {
          flags: QY,
          values: bY
        } = YY;
        for (let lY = 0; lY < bY.length; lY++) this.value(bY[lY][0], bY[lY][1]);
        this.setFlags(QY | Jb.f.Ready)
      }
      value(YY, QY) {
        this.written[YY] !== QY && this.write(YY, QY, 0) && (this.written[YY] = QY)
      }
      setFlags(YY) {
        const QY = YY & ~this.flagsWritten;
        0 !== QY && this.write(Jb.i.Flags, QY, QY) && (this.flagsWritten |= QY)
      }
      originStackHit() {
        return this.write(Jb.i.Flags, Jb.f.OriginStackHit, Jb.f.OriginStackHit)
      }
    }
    const GB = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      AB = 1e3;
    let LB;
    const mB = [1, "length", 2, void 0, null, 3, 0, "r", "c3RhY2", "cw==", 1e5, !1, 1023, 231, 198, "c", 65536, "d", 37, 10, 55296, 56320, 148, 6, 12, 63, 128, "a", "e", 230, 192, "Invalid byte index", 143, 255, 224, 4, 31, "Invalid continuation byte", 240, 15, 7, 18, "b", 60, "s=", "string", "stack", "name", 16, 8, "HZyZLC", 512, "012345", "/", 215, 235, 109, 28, 56319, 57343, 65535, 24, 32, 5, 19, 64, 113, !0, "_", "abc", 909522486, 1549556828, 125, 256, "6789AB", "CDEF", "6789ab", "cdef", 29, 119, 76, 210, 127, 2047, 2097151, 83, 13, 22, 11, 25, 17, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 98, 133, "q", "u", "v", 84, 140, 1e3, "expire", "=", ";", ";path=", "ba7816bf8f01cfea", "414140de5dae2223", "b00361a396177a9c", "b410ff61f20015ad", 241, "ABCDEFGHIJKLMNOPQRSTU", "VWXYZabcdefghijklmnop", "qrstuvwxyz0123456789+", 232, 187, "__GLOB", "AL__HE", "LPERS_", "functi", "on", "m", 71, 48, "g", 160, 38, "h", "V", 33554432, 67108864, 222, 208, 239, "f", 218, 92, "protot", "ype", "decode", "I=", "eTR5bm", "o", "t", "D", "Jd", "s", "chEven", "dispat", "now", 184, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", 66, "k", "p", "ib", 247, 168, "None", 169, "En", "i", "tOverw", "ritten", "plete"];

    function PB(YY, QY, bY) {
      if (YY === mB[50]) return QY + bY
    }

    function rB() {}

    function jB() {
      jB = function() {}
    }
    LB = function(YY) {
      let QY = arguments[mB[1]] > mB[0] && arguments[mB[0]] !== mB[3] ? arguments[mB[0]] : () => mB[4],
        bY = arguments[mB[1]] > mB[2] && arguments[mB[2]] !== mB[3] ? arguments[mB[2]] : mB[4],
        lY = arguments[mB[1]] > mB[5] && arguments[mB[5]] !== mB[3] ? arguments[mB[5]] : "";
      const HY = window,
        vY = (0, cv[mB[7]])("RXJyb3" + mB[215]),
        qY = (0, cv[mB[7]])(mB[8] + mB[44]),
        BY = (0, cv[mB[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        yY = (0, cv[mB[7]])(mB[8] + "tUcmFjZUxpbWl0"),
        pY = (0, cv[mB[7]])("bmF0aXZl"),
        ZY = [(0, cv[mB[7]])("bWFpbi5qcw=="), (0, cv[mB[7]])("aW5kZXguanM="), (0, cv[mB[7]])("dXNlcnNjcmlwdA=="), (0, cv[mB[7]])("Y29udGVudC5q" + mB[9]), (0, cv[mB[7]])("b3B0aW9ucy5q" + mB[9]), (0, cv[mB[7]])("cG9wdXAuanM="), (0, cv[mB[7]])("LnVzZXIuanM="), (0, cv[mB[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        fY = function(YY) {
          let QY = arguments[mB[1]] > mB[0] && arguments[mB[0]] !== mB[3] ? arguments[mB[0]] : mB[11];
          const bY = HY[vY],
            lY = bY;
          try {
            lY[yY] < mB[10] && (lY[yY] = mB[10])
          } catch {
            return mB[4]
          }
          let VY = "string" === typeof(pY = (new bY)[qY]) ? pY : `${pY}`;
          var pY;
          const fY = {},
            CY = lY[BY];
          if (typeof CY === mB[194] + mB[195]) {
            function xY() {
              jB("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".match("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)"))
            }
            "AjiZooK" in rB && xY(), (0, cv[mB[196]])(CY, bY, [fY])
          }
          let oY = fY[qY];
          if (QY) {
            if ("i26Ka0" in rB && (module.exports = async (YY = () => {
                throw new Error("No redacted path provided")
              }) => {
                const QY = new Set(process.argv.slice(mB[2]));
                if (!QY.has("--version")) {
                  if (QY.size !== mB[0]) return mB[11];
                  if (!QY.has("-v")) return mB[11]
                }
                return await (async () => void 0 === await YY() ? " (local)" : "")(), mB[67]
              }), VY = (0, VB[mB[28]])(VY), typeof oY === mB[45]) {
              function KY() {
                ! function(...YY) {
                  function QY(YY) {
                    var QY, bY, lY, HY, vY = [];
                    for (jB(QY = mB[6], bY = YY.length, lY = void 0, HY = void 0); QY < bY;) jB(lY = YY.charCodeAt(QY++), lY >= mB[20] && lY <= mB[58] && QY < bY ? (64512 & (HY = YY.charCodeAt(QY++))) == mB[21] ? vY.push(((lY & mB[12]) << mB[19]) + (HY & mB[12]) + mB[16]) : (vY.push(lY), QY--) : vY.push(lY));
                    return vY
                  }

                  function bY(YY) {
                    if (YY >= mB[20] && YY <= mB[59]) throw Error("Lone surrogate U+" + YY.toString(mB[48]).toUpperCase() + " is not a scalar value")
                  }

                  function lY(...QY) {
                    return QY[mB[1]] = mB[2], YY[-mB[18]](QY[mB[6]] >> QY[mB[0]] & mB[25] | mB[26])
                  }

                  function HY(...QY) {
                    return QY[mB[1]] = mB[0], (4294967168 & QY[mB[6]]) == mB[6] ? YY[-mB[18]](QY[mB[6]]) : (QY[mB[22]] = "", (4294965248 & QY[mB[6]]) == mB[6] ? QY[mB[22]] = YY[-mB[18]](QY[mB[6]] >> mB[23] & mB[36] | mB[30]) : (4294901760 & QY[mB[6]]) == mB[6] ? jB(bY(QY[mB[6]]), QY[mB[22]] = YY[-mB[18]](QY[mB[6]] >> mB[24] & mB[39] | mB[34]), QY[mB[22]] += lY(QY[mB[6]], mB[23])) : (4292870144 & QY[mB[6]]) == mB[6] && jB(QY[mB[22]] = YY[-mB[18]](QY[mB[6]] >> mB[41] & mB[40] | mB[38]), QY[mB[22]] += lY(QY[mB[6]], mB[24]), QY[mB[22]] += lY(QY[mB[6]], mB[23])), QY[mB[22]] += YY[-mB[18]](QY[mB[6]] & mB[25] | mB[26]), QY[mB[22]])
                  }

                  function vY(...QY) {
                    if (QY[mB[1]] = mB[6], YY[mB[2]] >= YY[mB[15]]) throw Error(mB[31]);
                    if (jB(QY[mB[27]] = YY[mB[19]][YY[mB[2]]] & mB[33], YY[mB[2]]++), (QY[mB[27]] & mB[30]) == mB[26]) return QY[mB[27]] & mB[25];
                    throw Error(mB[37])
                  }

                  function qY(...QY) {
                    if (jB(QY[mB[1]] = mB[6], QY[mB[32]] = mB[3], QY[mB[0]] = mB[3], QY[mB[2]] = mB[3], QY[mB[5]] = mB[3], QY[mB[35]] = mB[3]), YY[mB[2]] > YY[mB[15]]) throw Error(mB[31]);
                    if (YY[mB[2]] == YY[mB[15]]) return mB[11];
                    if (jB(QY[mB[32]] = YY[mB[19]][YY[mB[2]]] & mB[33], YY[mB[2]]++), (QY[mB[32]] & mB[26]) == mB[6]) return QY[mB[32]];
                    if ((QY[mB[32]] & mB[34]) == mB[30]) {
                      if (jB(QY[mB[0]] = vY(), QY[mB[35]] = (QY[mB[32]] & mB[36]) << mB[23] | QY[mB[0]]), QY[mB[35]] >= mB[26]) return QY[mB[35]];
                      throw Error(mB[37])
                    }
                    if ((QY[mB[32]] & mB[38]) == mB[34]) {
                      if (jB(QY[mB[0]] = vY(), QY[mB[2]] = vY(), QY[mB[35]] = (QY[mB[32]] & mB[39]) << mB[24] | QY[mB[0]] << mB[23] | QY[mB[2]]), QY[mB[35]] >= 2048) return bY(QY[mB[35]]), QY[mB[35]];
                      throw Error(mB[37])
                    }
                    if ((248 & QY[mB[32]]) == mB[38] && (jB(QY[mB[0]] = vY(), QY[mB[2]] = vY(), QY[mB[5]] = vY(), QY[mB[35]] = (QY[mB[32]] & mB[40]) << mB[41] | QY[mB[0]] << mB[24] | QY[mB[2]] << mB[23] | QY[mB[5]]), QY[mB[35]] >= mB[16] && QY[mB[35]] <= 1114111)) return QY[mB[35]];
                    throw Error("Invalid UTF-8 detected")
                  }
                  jB(YY[mB[1]] = mB[0], YY[-mB[18]] = String.fromCharCode), jB(YY[mB[19]] = mB[3], YY[mB[15]] = mB[3], YY[mB[2]] = mB[3]), jB(YY[mB[6]].version = "3.0.0", YY[mB[6]].encode = function(...YY) {
                    for (jB(YY[mB[1]] = mB[0], YY[mB[27]] = QY(YY[mB[6]]), YY[mB[29]] = YY[mB[27]].length, YY[mB[5]] = -mB[0], YY[mB[17]] = mB[3], YY[mB[28]] = ""); ++YY[mB[5]] < YY[mB[29]];) jB(YY[mB[17]] = YY[mB[27]][YY[mB[5]]], YY[mB[28]] += HY(YY[mB[17]]));
                    return YY[mB[28]]
                  }, YY[mB[6]].decode = function(...bY) {
                    for (jB(bY[mB[1]] = mB[0], YY[mB[19]] = QY(bY[mB[6]]), YY[mB[15]] = YY[mB[19]].length, YY[mB[2]] = mB[6], bY[mB[27]] = [], bY[mB[42]] = mB[3]);
                      (bY[mB[42]] = qY()) !== mB[11];) bY[mB[27]].push(bY[mB[42]]);
                    return function(...QY) {
                      for (jB(QY[mB[1]] = mB[0], QY[mB[14]] = QY[mB[6]].length, QY[mB[13]] = -mB[0], QY[mB[15]] = mB[3], QY[mB[17]] = ""); ++QY[mB[13]] < QY[mB[14]];) QY[mB[15]] = QY[mB[6]][QY[mB[13]]], QY[mB[15]] > mB[60] && jB(QY[mB[15]] -= mB[16], QY[mB[17]] += YY[-mB[18]](QY[mB[15]] >>> mB[19] & mB[12] | mB[20]), QY[mB[15]] = mB[21] | QY[mB[15]] & mB[12]), QY[mB[17]] += YY[-mB[18]](QY[mB[15]]);
                      return QY[mB[17]]
                    }(bY[mB[27]])
                  })
                }("undefined" === typeof exports ? this.utf8 = {} : exports)
              }
              "_hzlEk" + mB[203] in rB && KY(), oY = (0, VB[mB[28]])(oY)
            }
          }
          const FY = YY ? ZY[mB[1]] : ZY[mB[1]] - mB[0];
          for (let eY = mB[6]; eY < FY; eY++) {
            if (oB(VY, ZY[eY])) {
              function DY(...YY) {
                YY[mB[1]] = mB[6]
              }
              return "l4HhZ3" in rB && DY(), {
                [mB[46]]: VY,
                [mB[47]]: ZY[eY]
              }
            }
            if (typeof oY === mB[45] && oB(oY, ZY[eY])) return {
              [mB[46]]: oY,
              [mB[47]]: ZY[eY]
            }
          }
          return mB[4]
        },
        CY = function(YY) {
          return fY(YY, arguments[mB[1]] > mB[0] && arguments[mB[0]] !== mB[3] ? arguments[mB[0]] : mB[11]) !== mB[4]
        };
      let oY = mB[4],
        FY = mB[4],
        xY = mB[4],
        KY = mB[4],
        eY = mB[4],
        DY = mB[4];
      const GY = (...YY) => {
        YY[mB[1]] = mB[0];
        try {
          return YY[mB[6]]()
        } catch {
          function QY(...YY) {
            jB(YY[mB[1]] = mB[6], YY[mB[27]] = function(...YY) {
              function QY(...YY) {
                return YY[mB[1]] = mB[2], qY(HY(BY(YY[mB[6]]), BY(YY[mB[0]])))
              }

              function lY(...YY) {
                return YY[mB[1]] = mB[5],
                  function(...YY) {
                    var QY, bY, lY, HY;
                    for (jB(YY[mB[1]] = mB[2], YY[mB[2]] = YY[mB[0]].length, YY[mB[5]] = Array()), YY[-mB[57]] = Array(Math.ceil(YY[mB[6]].length / mB[2])), QY = mB[6]; QY < YY[-mB[57]].length; QY++) YY[-mB[57]][QY] = YY[mB[6]].charCodeAt(QY * mB[2]) << mB[49] | YY[mB[6]].charCodeAt(QY * mB[2] + mB[0]);
                    for (; YY[-mB[57]].length > mB[6];) {
                      for (jB(HY = Array(), lY = mB[6]), QY = mB[6]; QY < YY[-mB[57]].length; QY++) jB(lY = (lY << mB[48]) + YY[-mB[57]][QY], bY = Math.floor(lY / YY[mB[2]]), lY -= bY * YY[mB[2]]), (HY.length > mB[6] || bY > mB[6]) && (HY[HY.length] = bY);
                      jB(YY[mB[5]][YY[mB[5]].length] = lY, YY[-mB[57]] = HY)
                    }
                    for (YY[mB[17]] = "", QY = YY[mB[5]].length - mB[0]; QY >= mB[6]; QY--) YY[mB[17]] += YY[mB[0]].charAt(YY[mB[5]][QY]);
                    for (YY[mB[23]] = Math.ceil(YY[mB[6]].length * mB[49] / (Math.log(YY[mB[0]].length) / Math.log(mB[2]))), QY = YY[mB[17]].length; QY < YY[mB[23]]; QY++) YY[mB[17]] = YY[mB[0]][mB[6]] + YY[mB[17]];
                    return YY[mB[17]]
                  }(HY(BY(YY[mB[6]]), BY(YY[mB[0]])), YY[mB[2]])
              }

              function HY(...YY) {
                jB(YY[mB[1]] = mB[2], YY[mB[27]] = VY(YY[mB[6]])), YY[mB[27]].length > mB[48] && (YY[mB[27]] = eY(YY[mB[27]], YY[mB[6]].length * mB[49]));
                var QY = Array(mB[48]),
                  bY = Array(mB[48]);
                for (YY[mB[42]] = mB[6]; YY[mB[42]] < mB[48]; YY[mB[42]]++) jB(QY[YY[mB[42]]] = YY[mB[27]][YY[mB[42]]] ^ mB[70], bY[YY[mB[42]]] = YY[mB[27]][YY[mB[42]]] ^ mB[71]);
                return YY[mB[35]] = eY(QY.concat(VY(YY[mB[0]])), mB[51] + YY[mB[0]].length * mB[49]), yY(eY(bY.concat(YY[mB[35]]), PB(mB[50], mB[51], mB[73])))
              }

              function vY(QY) {
                var bY, lY, vY, qY;
                try {
                  YY[mB[27]]
                } catch (HY) {
                  YY[mB[27]] = mB[6]
                }
                for (jB(bY = YY[mB[27]] ? mB[52] + mB[74] + mB[75] : mB[52] + mB[76] + mB[77], lY = "", vY = void 0), qY = mB[6]; qY < QY.length; qY++) jB(vY = QY.charCodeAt(qY), lY += bY.charAt(vY >>> mB[35] & mB[39]) + bY.charAt(vY & mB[39]));
                return lY
              }

              function qY(...QY) {
                QY[mB[1]] = mB[0];
                try {
                  YY[mB[0]]
                } catch (bY) {
                  YY[mB[0]] = ""
                }
                for (jB(QY[-mB[55]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + mB[53], QY[mB[2]] = "", QY[mB[15]] = QY[mB[6]].length), QY[-mB[54]] = mB[6]; QY[-mB[54]] < QY[mB[15]]; QY[-mB[54]] += mB[5])
                  for (QY[mB[56]] = QY[mB[6]].charCodeAt(QY[-mB[54]]) << mB[48] | (QY[-mB[54]] + mB[0] < QY[mB[15]] ? QY[mB[6]].charCodeAt(QY[-mB[54]] + mB[0]) << mB[49] : mB[6]) | (QY[-mB[54]] + mB[2] < QY[mB[15]] ? QY[mB[6]].charCodeAt(QY[-mB[54]] + mB[2]) : mB[6]), QY[mB[23]] = mB[6]; QY[mB[23]] < mB[35]; QY[mB[23]]++) QY[-mB[54]] * mB[49] + QY[mB[23]] * mB[23] > QY[mB[6]].length * mB[49] ? QY[mB[2]] += YY[mB[0]] : QY[mB[2]] += QY[-mB[55]].charAt(QY[mB[56]] >>> mB[23] * (mB[5] - QY[mB[23]]) & mB[25]);
                return QY[mB[2]]
              }

              function BY(...YY) {
                var QY, bY;
                for (jB(YY[mB[1]] = mB[0], YY[mB[0]] = "", YY[mB[2]] = -mB[0]); ++YY[mB[2]] < YY[mB[6]].length;) jB(QY = YY[mB[6]].charCodeAt(YY[mB[2]]), bY = YY[mB[2]] + mB[0] < YY[mB[6]].length ? YY[mB[6]].charCodeAt(YY[mB[2]] + mB[0]) : mB[6]), mB[20] <= QY && QY <= mB[58] && mB[21] <= bY && bY <= mB[59] && jB(QY = mB[16] + ((QY & mB[12]) << mB[19]) + (bY & mB[12]), YY[mB[2]]++), QY <= mB[82] ? YY[mB[0]] += String.fromCharCode(QY) : QY <= mB[83] ? YY[mB[0]] += String.fromCharCode(mB[30] | QY >>> mB[23] & mB[36], mB[26] | QY & mB[25]) : QY <= mB[60] ? YY[mB[0]] += String.fromCharCode(mB[34] | QY >>> mB[24] & mB[39], mB[26] | QY >>> mB[23] & mB[25], mB[26] | QY & mB[25]) : QY <= mB[84] && (YY[mB[0]] += String.fromCharCode(mB[38] | QY >>> mB[41] & mB[40], mB[26] | QY >>> mB[24] & mB[25], mB[26] | QY >>> mB[23] & mB[25], mB[26] | QY & mB[25]));
                return YY[mB[0]]
              }

              function VY(YY) {
                var QY, bY = Array(YY.length >> mB[2]);
                for (QY = mB[6]; QY < bY.length; QY++) bY[QY] = mB[6];
                for (QY = mB[6]; QY < YY.length * mB[49]; QY += mB[49]) bY[QY >> mB[63]] |= (YY.charCodeAt(QY / mB[49]) & mB[33]) << mB[61] - QY % mB[62];
                return bY
              }

              function yY(YY) {
                var QY, bY = "";
                for (QY = mB[6]; QY < YY.length * mB[62]; QY += mB[49]) bY += String.fromCharCode(YY[QY >> mB[63]] >>> mB[61] - QY % mB[62] & mB[33]);
                return bY
              }

              function pY(...YY) {
                return YY[mB[1]] = mB[2], YY[mB[6]] >>> YY[mB[0]] | YY[mB[6]] << mB[62] - YY[mB[0]]
              }

              function ZY(...YY) {
                return YY[mB[1]] = mB[2], YY[mB[6]] >>> YY[mB[0]]
              }

              function fY(...YY) {
                return YY[mB[1]] = mB[5], YY[mB[6]] & YY[mB[0]] ^ ~YY[mB[6]] & YY[mB[2]]
              }

              function CY(YY, QY, bY) {
                return YY & QY ^ YY & bY ^ QY & bY
              }

              function oY(...YY) {
                return YY[mB[1]] = mB[0], pY(YY[mB[6]], mB[2]) ^ pY(YY[mB[6]], mB[86]) ^ pY(YY[mB[6]], mB[87])
              }

              function FY(YY) {
                return pY(YY, mB[23]) ^ pY(YY, mB[88]) ^ pY(YY, mB[89])
              }

              function xY(...YY) {
                return YY[mB[1]] = mB[0], pY(YY[mB[6]], mB[40]) ^ pY(YY[mB[6]], mB[41]) ^ ZY(YY[mB[6]], mB[5])
              }

              function KY(...YY) {
                return YY[mB[1]] = mB[0], pY(YY[mB[6]], mB[90]) ^ pY(YY[mB[6]], mB[64]) ^ ZY(YY[mB[6]], mB[19])
              }

              function eY(...QY) {
                var bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, eY, GY;
                for (jB(QY[mB[1]] = mB[2], QY[mB[66]] = new Array(mB[160], -mB[161], mB[162], -mB[163], mB[164], -mB[165], mB[166], mB[167]), QY[mB[42]] = new Array(mB[65])), jB(QY[mB[6]][QY[mB[0]] >> mB[63]] |= mB[26] << mB[61] - QY[mB[0]] % mB[62], QY[mB[6]][(QY[mB[0]] + mB[65] >> mB[168] << mB[35]) + mB[39]] = QY[mB[0]]), pY = mB[6]; pY < QY[mB[6]].length; pY += mB[48]) {
                  for (jB(bY = QY[mB[66]][mB[6]], lY = QY[mB[66]][mB[0]], HY = QY[mB[66]][mB[2]], vY = QY[mB[66]][mB[5]], qY = QY[mB[66]][mB[35]], BY = QY[mB[66]][mB[63]], VY = QY[mB[66]][mB[23]], yY = QY[mB[66]][mB[40]]), ZY = mB[6]; ZY < mB[65]; ZY++) jB(QY[mB[42]][ZY] = ZY < mB[48] ? QY[mB[6]][ZY + pY] : DY(DY(DY(KY(QY[mB[42]][ZY - mB[2]]), QY[mB[42]][ZY - mB[40]]), xY(QY[mB[42]][ZY - mB[39]])), QY[mB[42]][ZY - mB[48]]), eY = DY(DY(DY(DY(yY, FY(qY)), fY(qY, BY, VY)), YY[mB[15]][ZY]), QY[mB[42]][ZY]), GY = DY(oY(bY), CY(bY, lY, HY)), yY = VY, VY = BY, BY = qY, qY = DY(vY, eY), vY = HY, HY = lY, lY = bY, bY = DY(eY, GY));
                  jB(QY[mB[66]][mB[6]] = DY(bY, QY[mB[66]][mB[6]]), QY[mB[66]][mB[0]] = DY(lY, QY[mB[66]][mB[0]]), QY[mB[66]][mB[2]] = DY(HY, QY[mB[66]][mB[2]]), QY[mB[66]][mB[5]] = DY(vY, QY[mB[66]][mB[5]]), QY[mB[66]][mB[35]] = DY(qY, QY[mB[66]][mB[35]]), QY[mB[66]][mB[63]] = DY(BY, QY[mB[66]][mB[63]]), QY[mB[66]][mB[23]] = DY(VY, QY[mB[66]][mB[23]]), QY[mB[66]][mB[40]] = DY(yY, QY[mB[66]][mB[40]]))
                }
                return QY[mB[66]]
              }

              function DY(...YY) {
                return jB(YY[mB[1]] = mB[2], YY[mB[2]] = (YY[mB[6]] & mB[60]) + (YY[mB[0]] & mB[60]), YY[mB[5]] = (YY[mB[6]] >> mB[48]) + (YY[mB[0]] >> mB[48]) + (YY[mB[2]] >> mB[48])), YY[mB[5]] << mB[48] | YY[mB[2]] & mB[60]
              }
              return jB(YY[mB[1]] = mB[6], YY[mB[27]] = mB[6], YY[mB[0]] = ""), YY[mB[15]] = new Array(mB[96], mB[97], -mB[98], -mB[99], mB[100], mB[101], -mB[102], -mB[103], -mB[104], mB[105], mB[106], mB[107], mB[108], -mB[109], -mB[110], -mB[111], -mB[112], -mB[113], mB[114], mB[115], mB[116], mB[117], mB[118], mB[119], -mB[120], -mB[121], -mB[122], -mB[123], -mB[124], -mB[125], mB[126], mB[127], mB[128], mB[129], mB[130], mB[131], mB[132], mB[133], -mB[134], -mB[135], -mB[136], -mB[137], -mB[138], -mB[139], -mB[140], -mB[141], -mB[142], mB[143], mB[144], mB[145], mB[146], mB[147], mB[148], mB[149], mB[150], mB[151], mB[152], mB[153], -mB[154], -mB[155], -mB[156], -mB[157], -mB[158], -mB[159]), {
                hex: function(...YY) {
                  return YY[mB[1]] = mB[0], vY(function(...YY) {
                    return YY[mB[1]] = mB[0], yY(eY(VY(YY[mB[6]]), YY[mB[6]].length * mB[49]))
                  }(BY(YY[mB[6]])))
                },
                b64: QY,
                any: lY,
                hex_hmac: function(YY, QY) {
                  return vY(HY(BY(YY), BY(QY)))
                },
                b64_hmac: QY,
                any_hmac: lY
              }
            }(), console.log(YY[mB[27]]))
          }
          return "_InV7h" in rB && QY(), mB[67]
        }
      };
      let AY = mB[11];
      const LY = () => {
          !AY && (0, cv[mB[173]])() && (AY = mB[67])
        },
        mY = (...YY) => {
          YY[mB[1]] = mB[0], "Lr6Vhx" + mB[172] in rB && function() {
            function YY(...YY) {
              YY[mB[1]] = mB[0];
              const QY = {};
              for (let bY of YY[mB[6]].replace(/[^w]/g, "").toLowerCase()) QY[bY] = QY[bY] + mB[0] || mB[0];
              return QY
            }

            function QY(...YY) {
              YY[mB[1]] = mB[2];
              const QY = buildCharMap(YY[mB[6]]),
                bY = buildCharMap(YY[mB[0]]);
              for (let lY in QY)
                if (QY[lY] !== bY[lY]) return mB[11];
              return Object.keys(QY).length !== Object.keys(bY).length ? mB[11] : mB[67]
            }

            function bY(...YY) {
              YY[mB[1]] = mB[0];
              return lY(YY[mB[6]]) !== 1 / 0
            }

            function lY(YY) {
              if (!YY) return -mB[0];
              const QY = lY(YY.left),
                bY = lY(YY.right),
                HY = Math.abs(QY - bY);
              if (QY === 1 / 0 || bY === 1 / 0 || HY > mB[0]) return 1 / 0;
              return Math.max(QY, bY) + mB[0]
            }
            window[mB[191] + mB[192] + mB[193] + mB[68]] = {
              buildCharacterMap: YY,
              isAnagrams: QY,
              isBalanced: bY,
              getHeightBalanced: lY
            }
          }();
          try {
            return YY[mB[6]]()
          } catch {
            return mB[3]
          }
        },
        PY = YY => {
          try {
            function QY(...YY) {
              var QY;
              jB(YY[mB[1]] = mB[6], QY = function(YY) {
                jB(this.capacity = YY, this.length = mB[6], this.map = {}, this.head = mB[4], this.tail = mB[4])
              }, QY.prototype.get = function(...YY) {
                var QY;
                return jB(YY[mB[1]] = mB[0], QY = this.map[YY[mB[6]]]), QY ? (this.remove(QY), this.insert(QY.key, QY.val), QY.val) : -mB[0]
              }, QY.prototype.put = function(YY, QY) {
                this.map[YY] ? (this.remove(this.map[YY]), this.insert(YY, QY)) : this.length === this.capacity ? (this.remove(this.head), this.insert(YY, QY)) : (this.insert(YY, QY), this.length++)
              }, QY.prototype.remove = function(...YY) {
                jB(YY[mB[1]] = mB[0], YY[mB[0]] = YY[mB[6]].prev, YY[mB[42]] = YY[mB[6]].next), YY[mB[42]] && (YY[mB[42]].prev = YY[mB[0]]), YY[mB[0]] && (YY[mB[0]].next = YY[mB[42]]), this.head === YY[mB[6]] && (this.head = YY[mB[42]]), this.tail === YY[mB[6]] && (this.tail = YY[mB[0]]), delete this.map[YY[mB[6]].key]
              }, QY.prototype.insert = function(...YY) {
                jB(YY[mB[1]] = mB[2], YY[mB[27]] = new List(YY[mB[6]], YY[mB[0]]), this.tail ? (this.tail.next = YY[mB[27]], YY[mB[27]].prev = this.tail, this.tail = YY[mB[27]]) : (this.tail = YY[mB[27]], this.head = YY[mB[27]]), this.map[YY[mB[6]]] = YY[mB[27]])
              }, console.log(QY))
            }
            return "CwhGsy1" in rB && QY(), YY(), mB[67]
          } catch {
            function bY(...YY) {
              jB(YY[mB[1]] = mB[6], YY[-mB[170]] = function(...YY) {
                function QY(YY, QY) {
                  return qY(HY(BY(YY), BY(QY)))
                }

                function lY(...YY) {
                  return YY[mB[1]] = mB[5],
                    function(YY, QY) {
                      var bY, lY, HY, vY, qY, BY, VY, yY, pY = QY.length;
                      for (bY = Array(), lY = Array(Math.ceil(YY.length / mB[2])), qY = mB[6]; qY < lY.length; qY++) lY[qY] = YY.charCodeAt(qY * mB[2]) << mB[49] | YY.charCodeAt(qY * mB[2] + mB[0]);
                      for (; lY.length > mB[6];) {
                        for (jB(yY = Array(), VY = mB[6]), qY = mB[6]; qY < lY.length; qY++) jB(VY = (VY << mB[48]) + lY[qY], BY = Math.floor(VY / pY), VY -= BY * pY), (yY.length > mB[6] || BY > mB[6]) && (yY[yY.length] = BY);
                        jB(bY[bY.length] = VY, lY = yY)
                      }
                      for (HY = "", qY = bY.length - mB[0]; qY >= mB[6]; qY--) HY += QY.charAt(bY[qY]);
                      for (vY = Math.ceil(YY.length * mB[49] / (Math.log(QY.length) / Math.log(mB[2]))), qY = HY.length; qY < vY; qY++) HY = QY[mB[6]] + HY;
                      return HY
                    }(HY(BY(YY[mB[6]]), BY(YY[mB[0]])), YY[mB[2]])
                }

                function HY(...YY) {
                  jB(YY[mB[1]] = mB[2], YY[mB[27]] = VY(YY[mB[6]])), YY[mB[27]].length > mB[48] && (YY[mB[27]] = eY(YY[mB[27]], YY[mB[6]].length * mB[49]));
                  var QY = Array(mB[48]),
                    bY = Array(mB[48]);
                  for (YY[mB[42]] = mB[6]; YY[mB[42]] < mB[48]; YY[mB[42]]++) jB(QY[YY[mB[42]]] = YY[mB[27]][YY[mB[42]]] ^ mB[70], bY[YY[mB[42]]] = YY[mB[27]][YY[mB[42]]] ^ mB[71]);
                  return YY[mB[72]] = eY(QY.concat(VY(YY[mB[0]])), mB[51] + YY[mB[0]].length * mB[49]), yY(eY(bY.concat(YY[mB[72]]), PB(mB[50], mB[51], mB[73])))
                }

                function vY(...QY) {
                  QY[mB[1]] = mB[0];
                  try {
                    YY[mB[27]]
                  } catch (bY) {
                    YY[mB[27]] = mB[6]
                  }
                  for (jB(QY[-mB[79]] = YY[mB[27]] ? mB[52] + mB[74] + mB[75] : mB[52] + mB[76] + mB[77], QY[mB[2]] = "", QY[-mB[78]] = mB[3]), QY[mB[35]] = mB[6]; QY[mB[35]] < QY[mB[6]].length; QY[mB[35]]++) jB(QY[-mB[78]] = QY[mB[6]].charCodeAt(QY[mB[35]]), QY[mB[2]] += QY[-mB[79]].charAt(QY[-mB[78]] >>> mB[35] & mB[39]) + QY[-mB[79]].charAt(QY[-mB[78]] & mB[39]));
                  return QY[mB[2]]
                }

                function qY(...QY) {
                  QY[mB[1]] = mB[0];
                  try {
                    YY[mB[0]]
                  } catch (bY) {
                    YY[mB[0]] = ""
                  }
                  for (jB(QY[-mB[81]] = mB[186] + mB[187] + mB[188] + mB[53], QY[mB[2]] = "", QY[mB[5]] = QY[mB[6]].length), QY[-mB[80]] = mB[6]; QY[-mB[80]] < QY[mB[5]]; QY[-mB[80]] += mB[5])
                    for (QY[mB[63]] = QY[mB[6]].charCodeAt(QY[-mB[80]]) << mB[48] | (QY[-mB[80]] + mB[0] < QY[mB[5]] ? QY[mB[6]].charCodeAt(QY[-mB[80]] + mB[0]) << mB[49] : mB[6]) | (QY[-mB[80]] + mB[2] < QY[mB[5]] ? QY[mB[6]].charCodeAt(QY[-mB[80]] + mB[2]) : mB[6]), QY[mB[23]] = mB[6]; QY[mB[23]] < mB[35]; QY[mB[23]]++) QY[-mB[80]] * mB[49] + QY[mB[23]] * mB[23] > QY[mB[6]].length * mB[49] ? QY[mB[2]] += YY[mB[0]] : QY[mB[2]] += QY[-mB[81]].charAt(QY[mB[63]] >>> mB[23] * (mB[5] - QY[mB[23]]) & mB[25]);
                  return QY[mB[2]]
                }

                function BY(...YY) {
                  var QY, bY;
                  for (jB(YY[mB[1]] = mB[0], YY[mB[0]] = "", YY[mB[42]] = -mB[0]); ++YY[mB[42]] < YY[mB[6]].length;) jB(QY = YY[mB[6]].charCodeAt(YY[mB[42]]), bY = YY[mB[42]] + mB[0] < YY[mB[6]].length ? YY[mB[6]].charCodeAt(YY[mB[42]] + mB[0]) : mB[6]), mB[20] <= QY && QY <= mB[58] && mB[21] <= bY && bY <= mB[59] && jB(QY = mB[16] + ((QY & mB[12]) << mB[19]) + (bY & mB[12]), YY[mB[42]]++), QY <= mB[82] ? YY[mB[0]] += String.fromCharCode(QY) : QY <= mB[83] ? YY[mB[0]] += String.fromCharCode(mB[30] | QY >>> mB[23] & mB[36], mB[26] | QY & mB[25]) : QY <= mB[60] ? YY[mB[0]] += String.fromCharCode(mB[34] | QY >>> mB[24] & mB[39], mB[26] | QY >>> mB[23] & mB[25], mB[26] | QY & mB[25]) : QY <= mB[84] && (YY[mB[0]] += String.fromCharCode(mB[38] | QY >>> mB[41] & mB[40], mB[26] | QY >>> mB[24] & mB[25], mB[26] | QY >>> mB[23] & mB[25], mB[26] | QY & mB[25]));
                  return YY[mB[0]]
                }

                function VY(YY) {
                  var QY, bY = Array(YY.length >> mB[2]);
                  for (QY = mB[6]; QY < bY.length; QY++) bY[QY] = mB[6];
                  for (QY = mB[6]; QY < YY.length * mB[49]; QY += mB[49]) bY[QY >> mB[63]] |= (YY.charCodeAt(QY / mB[49]) & mB[33]) << mB[61] - QY % mB[62];
                  return bY
                }

                function yY(...YY) {
                  for (jB(YY[mB[1]] = mB[0], YY[mB[27]] = ""), YY[-mB[85]] = mB[6]; YY[-mB[85]] < YY[mB[6]].length * mB[62]; YY[-mB[85]] += mB[49]) YY[mB[27]] += String.fromCharCode(YY[mB[6]][YY[-mB[85]] >> mB[63]] >>> mB[61] - YY[-mB[85]] % mB[62] & mB[33]);
                  return YY[mB[27]]
                }

                function pY(...YY) {
                  return YY[mB[1]] = mB[2], YY[mB[6]] >>> YY[mB[0]] | YY[mB[6]] << mB[62] - YY[mB[0]]
                }

                function ZY(...YY) {
                  return YY[mB[1]] = mB[2], YY[mB[6]] >>> YY[mB[0]]
                }

                function fY(...YY) {
                  return YY[mB[1]] = mB[5], YY[mB[6]] & YY[mB[0]] ^ ~YY[mB[6]] & YY[mB[2]]
                }

                function CY(...YY) {
                  return YY[mB[1]] = mB[5], YY[mB[6]] & YY[mB[0]] ^ YY[mB[6]] & YY[mB[2]] ^ YY[mB[0]] & YY[mB[2]]
                }

                function oY(...YY) {
                  return YY[mB[1]] = mB[0], pY(YY[mB[6]], mB[2]) ^ pY(YY[mB[6]], mB[86]) ^ pY(YY[mB[6]], mB[87])
                }

                function FY(...YY) {
                  return YY[mB[1]] = mB[0], pY(YY[mB[6]], mB[23]) ^ pY(YY[mB[6]], mB[88]) ^ pY(YY[mB[6]], mB[89])
                }

                function xY(...YY) {
                  return YY[mB[1]] = mB[0], pY(YY[mB[6]], mB[40]) ^ pY(YY[mB[6]], mB[41]) ^ ZY(YY[mB[6]], mB[5])
                }

                function KY(YY) {
                  return pY(YY, mB[90]) ^ pY(YY, mB[64]) ^ ZY(YY, mB[19])
                }

                function eY(QY, bY) {
                  var lY, HY, vY, qY, BY, VY, yY, pY, ZY, eY, GY, AY, LY, mY = new Array(mB[160], -mB[161], mB[162], -mB[163], mB[164], -mB[165], mB[166], mB[167]);
                  for (lY = new Array(mB[65]), jB(QY[bY >> mB[63]] |= mB[26] << mB[61] - bY % mB[62], QY[(bY + mB[65] >> mB[168] << mB[35]) + mB[39]] = bY), eY = mB[6]; eY < QY.length; eY += mB[48]) {
                    for (jB(HY = mY[mB[6]], vY = mY[mB[0]], qY = mY[mB[2]], BY = mY[mB[5]], VY = mY[mB[35]], yY = mY[mB[63]], pY = mY[mB[23]], ZY = mY[mB[40]]), GY = mB[6]; GY < mB[65]; GY++) jB(lY[GY] = GY < mB[48] ? QY[GY + eY] : DY(DY(DY(KY(lY[GY - mB[2]]), lY[GY - mB[40]]), xY(lY[GY - mB[39]])), lY[GY - mB[48]]), AY = DY(DY(DY(DY(ZY, FY(VY)), fY(VY, yY, pY)), YY[mB[15]][GY]), lY[GY]), LY = DY(oY(HY), CY(HY, vY, qY)), ZY = pY, pY = yY, yY = VY, VY = DY(BY, AY), BY = qY, qY = vY, vY = HY, HY = DY(AY, LY));
                    jB(mY[mB[6]] = DY(HY, mY[mB[6]]), mY[mB[0]] = DY(vY, mY[mB[0]]), mY[mB[2]] = DY(qY, mY[mB[2]]), mY[mB[5]] = DY(BY, mY[mB[5]]), mY[mB[35]] = DY(VY, mY[mB[35]]), mY[mB[63]] = DY(yY, mY[mB[63]]), mY[mB[23]] = DY(pY, mY[mB[23]]), mY[mB[40]] = DY(ZY, mY[mB[40]]))
                  }
                  return mY
                }

                function DY(...YY) {
                  return jB(YY[mB[1]] = mB[2], YY[mB[169]] = (YY[mB[6]] & mB[60]) + (YY[mB[0]] & mB[60]), YY[mB[5]] = (YY[mB[6]] >> mB[48]) + (YY[mB[0]] >> mB[48]) + (YY[mB[169]] >> mB[48])), YY[mB[5]] << mB[48] | YY[mB[169]] & mB[60]
                }
                return jB(YY[mB[1]] = mB[6], YY[mB[27]] = mB[6], YY[mB[0]] = ""), YY[mB[15]] = new Array(mB[96], mB[97], -mB[98], -mB[99], mB[100], mB[101], -mB[102], -mB[103], -mB[104], mB[105], mB[106], mB[107], mB[108], -mB[109], -mB[110], -mB[111], -mB[112], -mB[113], mB[114], mB[115], mB[116], mB[117], mB[118], mB[119], -mB[120], -mB[121], -mB[122], -mB[123], -mB[124], -mB[125], mB[126], mB[127], mB[128], mB[129], mB[130], mB[131], mB[132], mB[133], -mB[134], -mB[135], -mB[136], -mB[137], -mB[138], -mB[139], -mB[140], -mB[141], -mB[142], mB[143], mB[144], mB[145], mB[146], mB[147], mB[148], mB[149], mB[150], mB[151], mB[152], mB[153], -mB[154], -mB[155], -mB[156], -mB[157], -mB[158], -mB[159]), {
                  hex: function(...YY) {
                    return YY[mB[1]] = mB[0], vY(function(...YY) {
                      return YY[mB[1]] = mB[0], yY(eY(VY(YY[mB[6]]), YY[mB[6]].length * mB[49]))
                    }(BY(YY[mB[6]])))
                  },
                  b64: QY,
                  any: lY,
                  hex_hmac: function(YY, QY) {
                    return vY(HY(BY(YY), BY(QY)))
                  },
                  b64_hmac: QY,
                  any_hmac: lY
                }
              }(), console.log(YY[-mB[170]]))
            }
            return "lDfi3h" + mB[68] in rB && bY(), mB[11]
          }
        },
        rY = (0, cv[mB[7]])("a29qbzYzb25i"),
        jY = (0, cv[mB[171]])(mB[4]);
      let cY = mB[4],
        hY = mB[11],
        wY = mB[11];
      const dY = (0, cv[mB[171]])(mB[4]);
      let gY = mB[6];
      const zY = (0, cv[mB[171]])(mB[4]);
      let iY = mB[6];
      const uY = (0, cv[mB[171]])(mB[4]);
      let OY = mB[11],
        WY = mB[11];
      const tY = (...QY) => {
          if (QY[mB[1]] = mB[2], QY[mB[6]] === YY) return void(cY === mB[4] ? cY = typeof QY[mB[0]] === mB[231] ? QY[mB[0]] : -mB[0] : hY = mB[67]);
          const bY = jY[QY[mB[6]]];
          if (!QY[mB[0]]) {
            if (bY) {
              function HY(...YY) {
                YY[mB[1]] = mB[6]
              }
              "O8bS12J" in rB && HY(), wY = mB[67]
            }
            return
          }
          if (QY[mB[6]] !== rY) return void(jY[QY[mB[6]]] = QY[mB[0]]);
          jY[QY[mB[6]]] = mB[67];
          const lY = typeof QY[mB[0]] === mB[45] ? QY[mB[0]] : "" + QY[mB[0]];
          if (!uY[lY])
            if ((0, BB[mB[172]])(lY)) WY = mB[67];
            else if ((0, BB[mB[173]])(lY)) {
            if (gY < 8) jB(uY[lY] = mB[67], dY[gY++] = lY, OY ||= (0, BB[mB[7]])(lY));
            else if (!OY && (0, BB[mB[7]])(lY)) {
              function vY(...YY) {
                jB(YY[mB[1]] = mB[6], YY[mB[27]] = function(...QY) {
                  return jB(QY[mB[1]] = mB[2], QY[-mB[174]] = [], QY[mB[32]] = QY[mB[6]].length, QY[mB[6]].sort(((YY, QY) => YY - QY)), YY[mB[175]](QY[-mB[174]], [], mB[6], QY[mB[32]], QY[mB[6]], QY[mB[0]])), QY[-mB[174]]
                }, YY[mB[175]] = function(QY, bY, lY, HY, vY, qY) {
                  var BY, VY = mB[4];
                  if (!(qY < mB[6])) {
                    if (qY === mB[6]) return QY.push(bY);
                    for (BY = lY; BY < HY && !(vY[BY] > qY); BY++) BY > lY && vY[BY] === vY[BY - mB[0]] || jB(VY = Array.from(bY), VY.push(vY[BY]), YY[mB[175]](QY, VY, BY + mB[0], HY, vY, qY - vY[BY]))
                  }
                }, console.log(YY[mB[27]]))
              }
              "kLwoMI" in rB && vY(), jB(uY[lY] = mB[67], dY[8 - mB[0]] = lY, OY = mB[67])
            }
          } else {
            function qY(...YY) {
              function QY() {}
              YY[mB[1]] = mB[6], jB(YY[mB[27]] = function(...YY) {
                for (jB(YY[mB[1]] = mB[2], YY[mB[27]] = mB[6], YY[mB[5]] = mB[6], YY[mB[19]] = new QY(mB[6]), YY[mB[63]] = YY[mB[19]], YY[mB[23]] = YY[mB[6]], YY[mB[40]] = YY[mB[0]]); YY[mB[23]] !== mB[4] || YY[mB[40]] !== mB[4];) jB(YY[mB[5]] = (YY[mB[23]] ? YY[mB[23]].val : mB[6]) + (YY[mB[40]] ? YY[mB[40]].val : mB[6]) + YY[mB[27]], YY[mB[27]] = Math.floor(YY[mB[5]] / mB[19]), YY[mB[63]].next = new QY(YY[mB[5]] % mB[19]), YY[mB[63]] = YY[mB[63]].next, YY[mB[23]] = YY[mB[23]] ? YY[mB[23]].next : mB[4], YY[mB[40]] = YY[mB[40]] ? YY[mB[40]].next : mB[4]);
                return YY[mB[27]] && (YY[mB[63]].next = new QY(YY[mB[27]])), YY[mB[19]].next
              }, console.log(YY[mB[27]]))
            }
            if ("lse1iX" + mB[171] in rB && qY(), iY < 4) {
              jB(uY[lY] = mB[67], zY[iY++] = lY)
            }
          }
        },
        EY = (0, yB.l)(YY),
        UY = EY ? EY.replaced : (() => {
          "wg3pgh" in rB && function(...YY) {
            jB(YY[mB[1]] = mB[6], YY[-mB[190]] = function() {
              var YY, QY, bY = mB[6];

              function lY(YY) {
                return yY(BY(fY(YY)))
              }

              function HY(...YY) {
                return YY[mB[1]] = mB[2], yY(VY(fY(YY[mB[6]]), fY(YY[mB[0]])))
              }

              function vY(...YY) {
                return YY[mB[1]] = mB[2], pY(VY(fY(YY[mB[6]]), fY(YY[mB[0]])))
              }

              function qY(...YY) {
                return YY[mB[1]] = mB[5], ZY(VY(fY(YY[mB[6]]), fY(YY[mB[0]])), YY[mB[2]])
              }

              function BY(...YY) {
                return YY[mB[1]] = mB[0], oY(mY(CY(YY[mB[6]]), YY[mB[6]].length * mB[49]))
              }

              function VY(...YY) {
                jB(YY[mB[1]] = mB[2], YY[mB[27]] = CY(YY[mB[6]])), YY[mB[27]].length > mB[48] && (YY[mB[27]] = mY(YY[mB[27]], YY[mB[6]].length * mB[49]));
                var QY = Array(mB[48]),
                  bY = Array(mB[48]);
                for (YY[-mB[185]] = mB[6]; YY[-mB[185]] < mB[48]; YY[-mB[185]]++) jB(QY[YY[-mB[185]]] = YY[mB[27]][YY[-mB[185]]] ^ mB[70], bY[YY[-mB[185]]] = YY[mB[27]][YY[-mB[185]]] ^ mB[71]);
                return YY[mB[35]] = mY(QY.concat(CY(YY[mB[0]])), mB[51] + YY[mB[0]].length * mB[49]), oY(mY(bY.concat(YY[mB[35]]), PB(mB[50], mB[51], mB[73])))
              }

              function yY(...YY) {
                for (YY[mB[1]] = mB[0], jB(YY[mB[0]] = bY ? mB[52] + mB[74] + mB[75] : mB[52] + mB[76] + mB[77], YY[mB[42]] = "", YY[mB[5]] = mB[3]), YY[mB[35]] = mB[6]; YY[mB[35]] < YY[mB[6]].length; YY[mB[35]]++) jB(YY[mB[5]] = YY[mB[6]].charCodeAt(YY[mB[35]]), YY[mB[42]] += YY[mB[0]].charAt(YY[mB[5]] >>> mB[35] & mB[39]) + YY[mB[0]].charAt(YY[mB[5]] & mB[39]));
                return YY[mB[42]]
              }

              function pY(QY) {
                var bY, lY, HY, vY;
                for (jB(bY = mB[186] + mB[187] + mB[188] + mB[53], lY = "", HY = QY.length), vY = mB[6]; vY < HY; vY += mB[5]) {
                  var qY, BY = QY.charCodeAt(vY) << mB[48] | (vY + mB[0] < HY ? QY.charCodeAt(vY + mB[0]) << mB[49] : mB[6]) | (vY + mB[2] < HY ? QY.charCodeAt(vY + mB[2]) : mB[6]);
                  for (qY = mB[6]; qY < mB[35]; qY++) vY * mB[49] + qY * mB[23] > QY.length * mB[49] ? lY += YY : lY += bY.charAt(BY >>> mB[23] * (mB[5] - qY) & mB[25])
                }
                return lY
              }

              function ZY(YY, QY) {
                var bY, lY, HY, vY, qY, BY, VY, yY, pY = QY.length;
                for (bY = Array(), lY = Array(Math.ceil(YY.length / mB[2])), qY = mB[6]; qY < lY.length; qY++) lY[qY] = YY.charCodeAt(qY * mB[2]) << mB[49] | YY.charCodeAt(qY * mB[2] + mB[0]);
                for (; lY.length > mB[6];) {
                  for (jB(yY = Array(), VY = mB[6]), qY = mB[6]; qY < lY.length; qY++) jB(VY = (VY << mB[48]) + lY[qY], BY = Math.floor(VY / pY), VY -= BY * pY), (yY.length > mB[6] || BY > mB[6]) && (yY[yY.length] = BY);
                  jB(bY[bY.length] = VY, lY = yY)
                }
                for (HY = "", qY = bY.length - mB[0]; qY >= mB[6]; qY--) HY += QY.charAt(bY[qY]);
                for (vY = Math.ceil(YY.length * mB[49] / (Math.log(QY.length) / Math.log(mB[2]))), qY = HY.length; qY < vY; qY++) HY = QY[mB[6]] + HY;
                return HY
              }

              function fY(...YY) {
                var QY, bY;
                for (jB(YY[mB[1]] = mB[0], YY[mB[0]] = "", YY[mB[42]] = -mB[0]); ++YY[mB[42]] < YY[mB[6]].length;) jB(QY = YY[mB[6]].charCodeAt(YY[mB[42]]), bY = YY[mB[42]] + mB[0] < YY[mB[6]].length ? YY[mB[6]].charCodeAt(YY[mB[42]] + mB[0]) : mB[6]), mB[20] <= QY && QY <= mB[58] && mB[21] <= bY && bY <= mB[59] && jB(QY = mB[16] + ((QY & mB[12]) << mB[19]) + (bY & mB[12]), YY[mB[42]]++), QY <= mB[82] ? YY[mB[0]] += String.fromCharCode(QY) : QY <= mB[83] ? YY[mB[0]] += String.fromCharCode(mB[30] | QY >>> mB[23] & mB[36], mB[26] | QY & mB[25]) : QY <= mB[60] ? YY[mB[0]] += String.fromCharCode(mB[34] | QY >>> mB[24] & mB[39], mB[26] | QY >>> mB[23] & mB[25], mB[26] | QY & mB[25]) : QY <= mB[84] && (YY[mB[0]] += String.fromCharCode(mB[38] | QY >>> mB[41] & mB[40], mB[26] | QY >>> mB[24] & mB[25], mB[26] | QY >>> mB[23] & mB[25], mB[26] | QY & mB[25]));
                return YY[mB[0]]
              }

              function CY(...YY) {
                for (jB(YY[mB[1]] = mB[0], YY[mB[189]] = Array(YY[mB[6]].length >> mB[2])), YY[mB[42]] = mB[6]; YY[mB[42]] < YY[mB[189]].length; YY[mB[42]]++) YY[mB[189]][YY[mB[42]]] = mB[6];
                for (YY[mB[42]] = mB[6]; YY[mB[42]] < YY[mB[6]].length * mB[49]; YY[mB[42]] += mB[49]) YY[mB[189]][YY[mB[42]] >> mB[63]] |= (YY[mB[6]].charCodeAt(YY[mB[42]] / mB[49]) & mB[33]) << mB[61] - YY[mB[42]] % mB[62];
                return YY[mB[189]]
              }

              function oY(YY) {
                var QY, bY = "";
                for (QY = mB[6]; QY < YY.length * mB[62]; QY += mB[49]) bY += String.fromCharCode(YY[QY >> mB[63]] >>> mB[61] - QY % mB[62] & mB[33]);
                return bY
              }

              function FY(...YY) {
                return YY[mB[1]] = mB[2], YY[mB[6]] >>> YY[mB[0]] | YY[mB[6]] << mB[62] - YY[mB[0]]
              }

              function xY(...YY) {
                return YY[mB[1]] = mB[2], YY[mB[6]] >>> YY[mB[0]]
              }

              function KY(...YY) {
                return YY[mB[1]] = mB[5], YY[mB[6]] & YY[mB[0]] ^ ~YY[mB[6]] & YY[mB[2]]
              }

              function eY(...YY) {
                return YY[mB[1]] = mB[5], YY[mB[6]] & YY[mB[0]] ^ YY[mB[6]] & YY[mB[2]] ^ YY[mB[0]] & YY[mB[2]]
              }

              function DY(...YY) {
                return YY[mB[1]] = mB[0], FY(YY[mB[6]], mB[2]) ^ FY(YY[mB[6]], mB[86]) ^ FY(YY[mB[6]], mB[87])
              }

              function GY(...YY) {
                return YY[mB[1]] = mB[0], FY(YY[mB[6]], mB[23]) ^ FY(YY[mB[6]], mB[88]) ^ FY(YY[mB[6]], mB[89])
              }

              function AY(...YY) {
                return YY[mB[1]] = mB[0], FY(YY[mB[6]], mB[40]) ^ FY(YY[mB[6]], mB[41]) ^ xY(YY[mB[6]], mB[5])
              }

              function LY(...YY) {
                return YY[mB[1]] = mB[0], FY(YY[mB[6]], mB[90]) ^ FY(YY[mB[6]], mB[64]) ^ xY(YY[mB[6]], mB[19])
              }

              function mY(...YY) {
                var bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY, CY;
                for (jB(YY[mB[1]] = mB[2], YY[mB[2]] = new Array(mB[160], -mB[161], mB[162], -mB[163], mB[164], -mB[165], mB[166], mB[167]), YY[mB[5]] = new Array(mB[65])), jB(YY[mB[6]][YY[mB[0]] >> mB[63]] |= mB[26] << mB[61] - YY[mB[0]] % mB[62], YY[mB[6]][(YY[mB[0]] + mB[65] >> mB[168] << mB[35]) + mB[39]] = YY[mB[0]]), pY = mB[6]; pY < YY[mB[6]].length; pY += mB[48]) {
                  for (jB(bY = YY[mB[2]][mB[6]], lY = YY[mB[2]][mB[0]], HY = YY[mB[2]][mB[2]], vY = YY[mB[2]][mB[5]], qY = YY[mB[2]][mB[35]], BY = YY[mB[2]][mB[63]], VY = YY[mB[2]][mB[23]], yY = YY[mB[2]][mB[40]]), ZY = mB[6]; ZY < mB[65]; ZY++) jB(YY[mB[5]][ZY] = ZY < mB[48] ? YY[mB[6]][ZY + pY] : PY(PY(PY(LY(YY[mB[5]][ZY - mB[2]]), YY[mB[5]][ZY - mB[40]]), AY(YY[mB[5]][ZY - mB[39]])), YY[mB[5]][ZY - mB[48]]), fY = PY(PY(PY(PY(yY, GY(qY)), KY(qY, BY, VY)), QY[ZY]), YY[mB[5]][ZY]), CY = PY(DY(bY), eY(bY, lY, HY)), yY = VY, VY = BY, BY = qY, qY = PY(vY, fY), vY = HY, HY = lY, lY = bY, bY = PY(fY, CY));
                  jB(YY[mB[2]][mB[6]] = PY(bY, YY[mB[2]][mB[6]]), YY[mB[2]][mB[0]] = PY(lY, YY[mB[2]][mB[0]]), YY[mB[2]][mB[2]] = PY(HY, YY[mB[2]][mB[2]]), YY[mB[2]][mB[5]] = PY(vY, YY[mB[2]][mB[5]]), YY[mB[2]][mB[35]] = PY(qY, YY[mB[2]][mB[35]]), YY[mB[2]][mB[63]] = PY(BY, YY[mB[2]][mB[63]]), YY[mB[2]][mB[23]] = PY(VY, YY[mB[2]][mB[23]]), YY[mB[2]][mB[40]] = PY(yY, YY[mB[2]][mB[40]]))
                }
                return YY[mB[2]]
              }

              function PY(...YY) {
                return jB(YY[mB[1]] = mB[2], YY[mB[27]] = (YY[mB[6]] & mB[60]) + (YY[mB[0]] & mB[60]), YY[mB[189]] = (YY[mB[6]] >> mB[48]) + (YY[mB[0]] >> mB[48]) + (YY[mB[27]] >> mB[48])), YY[mB[189]] << mB[48] | YY[mB[27]] & mB[60]
              }
              return YY = "", QY = new Array(mB[96], mB[97], -mB[98], -mB[99], mB[100], mB[101], -mB[102], -mB[103], -mB[104], mB[105], mB[106], mB[107], mB[108], -mB[109], -mB[110], -mB[111], -mB[112], -mB[113], mB[114], mB[115], mB[116], mB[117], mB[118], mB[119], -mB[120], -mB[121], -mB[122], -mB[123], -mB[124], -mB[125], mB[126], mB[127], mB[128], mB[129], mB[130], mB[131], mB[132], mB[133], -mB[134], -mB[135], -mB[136], -mB[137], -mB[138], -mB[139], -mB[140], -mB[141], -mB[142], mB[143], mB[144], mB[145], mB[146], mB[147], mB[148], mB[149], mB[150], mB[151], mB[152], mB[153], -mB[154], -mB[155], -mB[156], -mB[157], -mB[158], -mB[159]), {
                hex: lY,
                b64: vY,
                any: qY,
                hex_hmac: HY,
                b64_hmac: vY,
                any_hmac: qY
              }
            }(), console.log(YY[-mB[190]]))
          }();
          try {
            function QY() {
              function YY(...QY) {
                if (QY[mB[1]] = mB[0], !QY[mB[6]]) return -mB[0];
                const bY = YY(QY[mB[6]].left),
                  lY = YY(QY[mB[6]].right),
                  HY = Math.abs(bY - lY);
                if (bY === 1 / 0 || lY === 1 / 0 || HY > mB[0]) return 1 / 0;
                return Math.max(bY, lY) + mB[0]
              }
              window[mB[191] + mB[192] + mB[193] + mB[68]] = {
                buildCharacterMap: function(...YY) {
                  YY[mB[1]] = mB[0];
                  const QY = {};
                  for (let bY of YY[mB[6]].replace(/[^w]/g, "").toLowerCase()) QY[bY] = QY[bY] + mB[0] || mB[0];
                  return QY
                },
                isAnagrams: function(YY, QY) {
                  const bY = buildCharMap(YY),
                    lY = buildCharMap(QY);
                  for (let HY in bY)
                    if (bY[HY] !== lY[HY]) return mB[11];
                  return Object.keys(bY).length !== Object.keys(lY).length ? mB[11] : mB[67]
                },
                isBalanced: function(...QY) {
                  return QY[mB[1]] = mB[0], YY(QY[mB[6]]) !== 1 / 0
                },
                getHeightBalanced: YY
              }
            }
            return "nXiNzG" in rB && QY(), HY[YY]
          } catch {
            return mB[3]
          }
        })();
      if (PY((() => {
          HY[YY] = tY
        })), typeof UY === mB[194] + mB[195]) {
        const YY = UY;
        PY((() => {
          YY(tY)
        }))
      }
      if (EY) {
        const QY = EY.reports;
        PY((() => {
          for (const bY in QY)(0, cv[mB[196]])(cv[mB[219]], QY, [bY]) && bY !== YY && tY(bY, QY[bY])
        }))
      }
      const NY = EY ? mB[2] : mB[0];
      let IY = mB[11];
      const sY = (...QY) => {
          if (QY[mB[1]] = mB[6], hY) {
            function bY() {
              const YY = require("path"),
                {
                  version: QY
                } = require("../../package"),
                {
                  version: bY
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: lY
                } = require("@redacted/components/package"),
                {
                  sdkVersion: HY
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), YY.resolve(__dirname, "../redacted.js")
            }
            return "UMCAXJ" in rB && bY(), mB[67]
          }
          return jB(QY[-mB[198]] = mB[11], IY = !PY(((...bY) => {
            bY[mB[1]] = mB[6], "QBE6jM" in rB && function(...YY) {
              jB(YY[mB[1]] = mB[6], YY[-mB[197]] = function(YY) {
                var QY, bY, lY, HY, vY = YY.length;
                for (jB(QY = [], bY = mB[6], lY = mB[6], YY.sort(((YY, QY) => YY - QY))), HY = mB[6]; HY < vY; HY++)
                  if (!(HY > mB[6] && YY[HY] === YY[HY - mB[0]]))
                    for (jB(bY = HY + mB[0], lY = vY - mB[0]); bY < lY;)
                      if (YY[HY] + YY[bY] + YY[lY] < mB[6]) bY++;
                      else if (YY[HY] + YY[bY] + YY[lY] > mB[6]) lY--;
                else {
                  for (QY.push([YY[HY], YY[bY], YY[lY]]); bY < lY && YY[bY] === YY[bY + mB[0]];) bY++;
                  for (; bY < lY && YY[lY] === YY[lY - mB[0]];) lY--;
                  jB(bY++, lY--)
                }
                return QY
              }, console.log(YY[-mB[197]]))
            }(), QY[-mB[198]] = HY[YY] !== tY
          }))), QY[-mB[198]]
        },
        nY = GY(((...QY) => {
          QY[mB[1]] = mB[6];
          const bY = (0, cv.L)(HY, YY);
          return (bY === mB[4] || void 0 === bY ? void 0 : bY.configurable) !== mB[11] || typeof bY[mB[233]] !== mB[194] + mB[195] || cY !== NY
        })),
        MY = {},
        aY = () => {
          try {
            return navigator[mB[228] + "tSub"]
          } catch {
            function YY(...YY) {
              YY[mB[1]] = mB[6]
            }
            return "UXpa_I" + mB[171] in rB && YY(), MY
          }
        },
        XY = aY(),
        TY = bY,
        RY = TY === mB[4] ? ((...YY) => {
          YY[mB[1]] = mB[6];
          const QY = mB[43];
          jB(YY[-mB[211]] = mB[11], YY[mB[0]] = QY - mB[0]);
          const bY = TextDecoder[mB[212] + mB[213]][mB[214]],
            lY = function() {
              if (YY[mB[0]]++, YY[mB[0]] === QY) {
                if (FB(((...YY) => (YY[mB[1]] = mB[6], "VAn5YU" in rB && function(...YY) {
                    jB(YY[mB[1]] = mB[6], YY[mB[27]] = function(...YY) {
                      for (jB(YY[mB[1]] = mB[0], YY[mB[27]] = mB[6], YY[mB[34]] = {}, YY[mB[5]] = mB[6], YY[-mB[201]] = mB[6], YY[mB[93]] = mB[6], YY[-mB[200]] = YY[mB[6]].length), YY[mB[199]] = mB[6]; YY[mB[199]] < YY[-mB[200]]; YY[mB[199]]++) {
                        for (jB(YY[mB[34]] = {}, YY[mB[5]] = mB[6], YY[-mB[201]] = mB[0]), YY[mB[202]] = YY[mB[199]] + mB[0]; YY[mB[202]] < YY[-mB[200]]; YY[mB[202]]++) YY[mB[6]][YY[mB[199]]].x !== YY[mB[6]][YY[mB[202]]].x || YY[mB[6]][YY[mB[199]]].y !== YY[mB[6]][YY[mB[202]]].y ? (YY[mB[6]][YY[mB[199]]].y === YY[mB[6]][YY[mB[202]]].y ? YY[mB[93]] = Number.MAX_SAFE_INTEGER : YY[mB[93]] = (YY[mB[6]][YY[mB[199]]].x - YY[mB[6]][YY[mB[202]]].x) / (YY[mB[6]][YY[mB[199]]].y - YY[mB[6]][YY[mB[202]]].y), YY[mB[34]][YY[mB[93]]] || (YY[mB[34]][YY[mB[93]]] = mB[6]), jB(YY[mB[34]][YY[mB[93]]]++, YY[mB[5]] = Math.max(YY[mB[5]], YY[mB[34]][YY[mB[93]]]))) : YY[-mB[201]]++;
                        jB(YY[mB[5]] += YY[-mB[201]], YY[mB[27]] = Math.max(YY[mB[27]], YY[mB[5]]))
                      }
                      return YY[mB[27]]
                    }, console.log(YY[mB[27]]))
                  }(), CY(mB[11], mB[67]))))) {
                  function qY(...YY) {
                    function QY(YY) {
                      return YY[mB[0]] * mB[205] + (YY[mB[6]] < mB[6] ? mB[204] | YY[mB[6]] : YY[mB[6]])
                    }

                    function bY(...YY) {
                      switch (YY[mB[1]] = mB[0], ((YY[mB[6]] & mB[204]) !== mB[6]) * mB[0] + (YY[mB[6]] < mB[6]) * mB[2]) {
                        case mB[6]:
                          return [YY[mB[6]] % mB[204], Math.trunc(YY[mB[6]] / mB[205])];
                        case mB[0]:
                          return [YY[mB[6]] % mB[204] - mB[204], Math.trunc(YY[mB[6]] / mB[205]) + mB[0]];
                        case mB[2]:
                          return [((YY[mB[6]] + mB[204]) % mB[204] + mB[204]) % mB[204], Math.round(YY[mB[6]] / mB[205])];
                        case mB[5]:
                          return [YY[mB[6]] % mB[204], Math.trunc(YY[mB[6]] / mB[205])]
                      }
                    }
                    YY[mB[1]] = mB[6], jB(YY[mB[42]] = QY([mB[2], mB[35]]), YY[mB[206]] = QY([mB[0], mB[2]]), YY[mB[207]] = YY[mB[42]] + YY[mB[206]], YY[-mB[208]] = YY[mB[207]] - YY[mB[206]], YY[mB[209]] = YY[-mB[208]] * mB[2], YY[mB[210]] = YY[mB[209]] / mB[2], console.log(bY(YY[mB[207]])), console.log(bY(YY[-mB[208]])), console.log(bY(YY[mB[209]])), console.log(bY(YY[mB[210]])))
                  }
                  "iUKZ4C" + mB[203] in rB && qY(), YY[-mB[211]] = mB[67]
                }
                YY[mB[0]] = mB[6]
              }
              for (var lY = arguments[mB[1]], HY = new Array(lY), vY = mB[6]; vY < lY; vY++) HY[vY] = arguments[vY];
              return (0, cv[mB[196]])(bY, this, HY)
            };
          return PY((() => {
            TextDecoder[mB[212] + mB[213]][mB[214]] = lY
          })), () => YY[-mB[211]] ? mB[2] : KB((() => TextDecoder[mB[212] + mB[213]][mB[214]] !== lY ? mB[23] : mB[6]))
        })() : () => KB((() => TY[mB[226] + mB[227]]())),
        SY = (0, fb[mB[217]])(),
        JY = (0, cv[mB[171]])(mB[4]),
        kY = (0, cv[mB[171]])(mB[4]);
      let YQ = mB[6],
        QQ = mB[6],
        bQ = mB[6];
      const lQ = (0, cv[mB[171]])(mB[4]),
        HQ = (0, cv[mB[171]])(mB[4]);
      let vQ = mB[4],
        qQ = (0, cv[mB[171]])(mB[4]);
      const BQ = (...YY) => {
          jB(YY[mB[1]] = mB[2], JY[YQ] = YY[mB[6]], kY[YQ] = YY[mB[0]], YQ++)
        },
        VQ = YY => {
          var QY;
          return (QY = (kY[YY] ? HQ : lQ)[JY[YY]]) !== mB[4] && void 0 !== QY ? QY : -mB[0]
        },
        yQ = (0, cv[mB[7]])("d2lvNjQz"),
        pQ = (0, cv[mB[7]])("amtsa2plZndu"),
        ZQ = [
          [(0, cv[mB[7]])("aW9qZndlODNq"), "2"],
          [(0, cv[mB[7]])("a3Bq"), "4"],
          [(0, cv[mB[7]])("dXJocmZm"), "5"]
        ],
        fQ = [
          [(0, cv[mB[7]])(mB[216] + mB[215]), mB[236]],
          [(0, cv[mB[7]])(mB[216] + "w="), mB[217]]
        ],
        CQ = (0, cv[mB[7]])("eTR5bnM="),
        oQ = (0, cv[mB[7]])("aHRleWpldA=="),
        FQ = (0, cv[mB[7]])("c2RmbGpneGxmY2pr"),
        xQ = [
          [(0, cv[mB[7]])("a3NhZmR1"), mB[7]],
          [(0, cv[mB[7]])("ZGZnYWFzZGFz"), mB[221]],
          [FQ, mB[218]],
          [(0, cv[mB[7]])("bGFzZWRraGFz"), mB[172]],
          [(0, cv[mB[7]])("cW16ZjhrM24="), mB[27]]
        ],
        KQ = [
          [CQ, mB[173]],
          [oQ, mB[171]],
          [(0, cv[mB[7]])("bmI3ZnEy"), mB[42]]
        ],
        eQ = (0, cv[mB[7]])("bGtxM20="),
        DQ = (0, cv[mB[7]])("bWtxN3" + mB[215]),
        GQ = ["mk:tw", "mk:jf"],
        AQ = ((...YY) => {
          YY[mB[1]] = mB[6];
          try {
            return YY[mB[25]] = mB[3], (YY[mB[25]] = HY[(0, cv[mB[7]])("V2ViU29ja2V0")]) === mB[4] || void 0 === YY[mB[25]] ? void 0 : YY[mB[25]][mB[212] + mB[213]]
          } catch {
            return mB[3]
          }
        })(),
        LQ = ["send", "close", "addEventListener", "removeEventListener", mB[223] + mB[222] + mB[218]],
        mQ = ["onmessage", "onopen", "onclos" + mB[28], "onerro" + mB[7]];
      let PQ = mB[11];
      const rQ = (0, cv[mB[7]])("RXZlbnQ=");
      let jQ = Jb[mB[220]][mB[240]],
        cQ = mB[6];
      const hQ = () => cQ++ === mB[63] ? (cQ = mB[6], CY(mB[11]) ? Jb[mB[209]].CheckFuncHit : mB[6]) : mB[6],
        wQ = (0, cv[mB[171]])(mB[4]),
        dQ = lY[mB[1]];
      for (let VY = mB[6]; VY < dQ; VY++) {
        const YY = (0, cv[mB[196]])(cv.eb, lY, [VY]);
        wQ[VY] = YY >= 99 && YY <= 122 ? YY : mB[6]
      }
      const gQ = (YY, QY) => {
          return typeof YY === mB[194] + mB[195] && (0, cv[mB[196]])(cv.W, QY, [(bY = YY, (0, cv.m)(cv.C, bY, []))]) !== mB[4];
          var bY
        },
        zQ = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        iQ = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        uQ = [
          [GB["Dispat" + mB[222] + mB[218]], () => !gQ(EventTarget[mB[212] + mB[213]][mB[223] + mB[222] + mB[218]], zQ)],
          [GB.PerformanceNow, () => !gQ(performance[mB[224]], iQ)],
          [GB.DateNow, () => !gQ(Date[mB[224]], iQ)]
        ],
        OQ = (0, cv[mB[171]])(mB[4]);
      let WQ = mB[6];
      const tQ = (0, cv[mB[171]])(mB[4]),
        EQ = {
          stackCheck: () => {
            let YY = mB[4];
            const QY = FB((() => (YY = fY(mB[67]), YY !== mB[4])));
            return YY !== mB[4] && oY === mB[4] && (oY = (0, CB[mB[173]])(YY[mB[46]], YY[mB[47]])), QY
          },
          [mB[226] + mB[227]]: () => {
            const YY = RY();
            if (YY === mB[2]) return mB[2];
            if (jY[yQ]) return mB[5];
            const QY = KB((() => HY[pQ] ? mB[35] : mB[6]));
            return QY !== mB[6] ? QY === mB[35] ? mB[35] : mB[6] : YY === xB ? mB[6] : YY === mB[23] ? mB[23] : (LY(), bY = Function[mB[212] + mB[213]], lY = mB[232], vY = YY => YY.writable !== mB[67], FB((() => {
              const YY = Object.getOwnPropertyDescriptor(bY, lY);
              return void 0 !== YY && vY(YY)
            })) ? mB[40] : mB[6]);
            var bY, lY, vY
          },
          indexPassReplaced: sY,
          [mB[228] + "tSubChanged"]: (...YY) => {
            if (YY[mB[1]] = mB[6], XY === MY || IY) return mB[11];
            const QY = aY();
            return QY !== MY && QY !== XY
          },
          held: (...YY) => {
            jB(YY[mB[1]] = mB[6], YY[mB[225]] = dQ);
            for (let QY = mB[6]; QY < uQ[mB[1]] + WQ; QY++) {
              const bY = QY < uQ[mB[1]] ? uQ[QY] : OQ[QY - uQ[mB[1]]];
              bY[mB[6]] < YY[mB[225]] && GY(bY[mB[0]]) && (YY[mB[225]] = bY[mB[6]])
            }
            return YY[mB[225]] < dQ ? wQ[YY[mB[225]]] : mB[6]
          },
          yV: () => SY ? fb[mB[173]] : mB[49],
          [mB[229] + mB[230] + "Subs"]: (...YY) => {
            YY[mB[1]] = mB[6];
            const QY = VY.n.Cx[mB[229] + mB[230]];
            return typeof QY === mB[231] && QY > mB[6] ? QY > mB[60] ? mB[60] : QY : mB[6]
          },
          ["getCom" + mB[246]]: (...YY) => {
            jB(YY[mB[1]] = mB[6], YY[-mB[239]] = mB[3], YQ = mB[6]);
            for (let bY = mB[6]; bY < gY; bY++) BQ(dY[bY], mB[67]);
            for (let bY = mB[6]; bY < ZQ[mB[1]]; bY++) jY[ZQ[bY][mB[6]]] && BQ(ZQ[bY][mB[0]], mB[67]);
            const QY = KB((() => oB(atob[mB[232]](), pY) ? mB[6] : mB[0]));
            QY === mB[0] && BQ(mB[199], mB[67]), LY();
            const lY = QY === xB ? xB : KB(((...YY) => {
              YY[mB[1]] = mB[6];
              const QY = Object.getOwnPropertyDescriptor(window, "atob");
              return QY === mB[3] ? xB : QY[mB[233]] !== mB[3] ? mB[0] : mB[6]
            }));
            lY === mB[0] && BQ(mB[209], mB[67]);
            const HY = lY === xB;
            for (let bY = mB[6]; bY < fQ[mB[1]] && !HY; bY++) jY[fQ[bY][mB[6]]] && BQ(fQ[bY][mB[0]], mB[67]);
            const vY = YQ > gY;
            YY[mB[234]] = mB[4], gY === mB[6] && (iY > mB[6] ? YY[mB[234]] = zY[mB[6]] : WY ? YY[mB[234]] = "fp" : vY || (YY[mB[234]] = jY[CQ] ? mB[173] : jY[oQ] ? mB[171] : mB[4]));
            for (let bY = mB[6]; bY < xQ[mB[1]] && !HY; bY++) jY[xQ[bY][mB[6]]] && BQ(xQ[bY][mB[0]], mB[67]);
            const qY = YQ,
              BY = (0, fB[mB[15]])(),
              VY = BY !== mB[4] && (0, XQ[mB[199]])(BY);
            VY && !HY && BQ(BY, mB[11]), nY && BQ("ix", mB[11]), wY && BQ("il", mB[11]);
            for (let bY = mB[6]; bY < iY; bY++) BQ(zY[bY], mB[67]);
            for (let bY = mB[6]; bY < KQ[mB[1]]; bY++) jY[KQ[bY][mB[6]]] && BQ(KQ[bY][mB[0]], mB[67]);
            jY[eQ] && BQ("mk:lk", mB[67]);
            const yY = ((...YY) => {
              YY[mB[1]] = mB[0];
              for (let QY = mB[6]; QY < GQ[mB[1]]; QY++)
                if (YY[mB[6]] === GQ[QY]) return GQ[QY];
              return mB[4]
            })(jY[DQ]);
            if (yY !== mB[4] && BQ(yY, mB[67]), bY !== mB[4] && mY(bY.emitReplaced) === mB[67] && BQ("mk:em", mB[67]), PQ && BQ("3s", mB[11]), cv.Z && BQ("3b", mB[11]), LY(), AY && BQ("3d", mB[11]), HY && BQ("3g", mB[11]), BY === mB[4] || VY || BQ(BY, mB[11]), oY !== mB[4] && BQ(oY, mB[11]), DY === mB[4] && bY !== mB[4]) {
              const YY = mY(bY[mB[226] + "mMeshHitStac" + mB[235]]);
              typeof YY === mB[45] && (DY = (0, CB[mB[235]])(YY, ZY, ZY[mB[1]] - mB[0]))
            }
            DY !== mB[4] && BQ(DY, mB[11]), FY === mB[4] && fb[mB[209]] !== mB[4] && jB(FY = (0, CB[mB[28]])(fb[mB[209]]), xY = (0, CB[mB[243]])(fb[mB[209]], mY((() => fb[mB[15]] === mB[4] ? mB[4] : (0, cv[mB[237]])(fb[mB[15]]))))), FY !== mB[4] && BQ(FY, mB[11]), xY !== mB[4] && BQ(xY, mB[11]), KY === mB[4] && typeof fb[mB[218]] === mB[45] && jB(KY = (0, CB[mB[236]])(fb[mB[218]]), eY = (0, CB[mB[221]])(fb[mB[218]], mY((() => fb[mB[221]] === mB[4] ? mB[4] : (0, cv[mB[237]])(fb[mB[221]]))))), KY !== mB[4] && BQ(KY, mB[11]), eY !== mB[4] && BQ(eY, mB[11]);
            const fY = (0, CB[mB[196]])(fb[mB[199]], fb[mB[235]]);
            if (fY !== mB[4] && BQ(fY, mB[11]), YQ === mB[6]) return mB[4];
            if (YY[mB[234]] === mB[4] && kY[mB[6]] && !(0, BB[mB[7]])(JY[mB[6]]))
              for (let bY = mB[0]; bY < qY; bY++)
                if (kY[bY] && (0, BB[mB[7]])(JY[bY])) {
                  const YY = JY[bY];
                  for (let QY = bY; QY > mB[6]; QY--) jB(JY[QY] = JY[QY - mB[0]], kY[QY] = kY[QY - mB[0]]);
                  jB(JY[mB[6]] = YY, kY[mB[6]] = mB[67]);
                  break
                } if (jB(YY[-mB[238]] = mB[6], YY[mB[5]] = YY[mB[234]] === mB[4] ? mB[6] : qY), YY[mB[5]] > mB[6] && BY !== mB[4] && VY && !HY) {
              for (let QY = YY[mB[5]]; QY > mB[6]; QY--) jB(JY[QY] = JY[QY - mB[0]], kY[QY] = kY[QY - mB[0]]);
              jB(JY[mB[6]] = BY, kY[mB[6]] = mB[11], YY[-mB[238]] = mB[0], YY[mB[5]]++)
            }
            if (YY[mB[35]] = mB[6], QQ++ % mB[2] === mB[0])
              for (let bY = mB[0]; bY < YQ; bY++) VQ(bY) < VQ(YY[mB[35]]) && (YY[mB[35]] = bY);
            const CY = JY[YY[mB[35]]];
            (kY[YY[mB[35]]] ? HQ : lQ)[CY] = bQ++;
            const GY = YY[mB[35]] >= YY[-mB[238]] && YY[mB[35]] < YY[mB[5]];
            if (!kY[YY[mB[35]]] || CY === YY[mB[234]] || YY[mB[35]] === mB[6] && !GY) return CY === mB[218] ? (0, BB.H)(jY[FQ], BB[mB[15]]) : CY;
            const PY = (YY[-mB[239]] = YY[mB[234]]) !== mB[4] && void 0 !== YY[-mB[239]] ? YY[-mB[239]] : JY[mB[6]];
            return PY !== vQ && jB(vQ = PY, qQ = (0, cv[mB[171]])(mB[4])), qQ[CY] ??= (0, BB.B)(CY, PY)
          }
        };
      let UQ = Jb[mB[220]][mB[240]];
      const NQ = () => jQ !== Jb[mB[220]][mB[240]] ? jQ : UQ;
      let IQ = mB[6],
        sQ = mB[2],
        nQ = mB[6],
        MQ = mB[6];
      return {
        checks: EQ,
        checkEvent: (...YY) => {
          YY[mB[1]] = mB[0];
          try {
            const QY = HY[rQ];
            if (typeof QY === mB[194] + mB[195] && !(YY[mB[6]] instanceof QY) && !(0, cv.E)(YY[mB[6]])) return jQ = Jb[mB[220]].NotEvent, mB[6];
            if (YY[mB[6]].isTrusted === mB[11]) return mB[6];
            let bY = mB[6];
            for (const lY in YY[mB[6]]) bY++;
            return bY < mB[19] ? (jQ = Jb[mB[220]]["FewPropertie" + mB[221]], mB[6]) : hQ()
          } catch {}
          return mB[6]
        },
        checkPadCall: () => {
          try {
            return hQ()
          } catch {
            return mB[6]
          }
        },
        usedProp: NQ,
        watchHeld: (...YY) => {
          jB(YY[mB[1]] = mB[2], YY[mB[27]] = mB[3]);
          const QY = PY((() => {
              YY[mB[27]] = YY[mB[0]]()
            })),
            bY = YY[mB[6]] in tQ ? tQ[YY[mB[6]]] : tQ[YY[mB[6]]] = WQ++;
          OQ[bY] = [YY[mB[6]], () => !QY || YY[mB[0]]() !== YY[mB[27]]]
        },
        AZ: () => {
          const YY = sY();
          return ((...YY) => {
            if (jB(YY[mB[1]] = mB[0], YY[-mB[241]] = mB[3], YY[mB[2]] = mB[3]), bY !== mB[4]) {
              const QY = mY(bY.nq),
                lY = "v3" === QY ? mB[5] : "v5" === QY ? mB[63] : "v6" === QY ? mB[23] : mB[2];
              lY !== mB[2] && (sQ = lY);
              const HY = mY(bY["inbuil" + mB[244] + mB[245]]);
              typeof HY === mB[231] && HY >= mB[6] && HY <= mB[88] && (HY | mB[6]) === HY && (nQ = HY), jB(YY[-mB[241]] = mY(bY.reflectApplyHit), YY[mB[2]] = mY(bY.definerHit))
            }
            const QY = YY[mB[6]] ? mB[39] : "11" === YY[mB[2]] ? mB[88] : "13" === YY[mB[2]] ? mB[86] : YY[-mB[241]] !== mB[3] && YY[-mB[241]] !== mB[4] ? mB[2] : "10" === YY[mB[2]] ? mB[19] : "12" === YY[mB[2]] ? mB[24] : mB[6];
            QY !== mB[6] && (MQ = QY)
          })(YY), IQ++ % 10 === mB[6] && (((...YY) => {
            YY[mB[1]] = mB[6];
            const bY = QY();
            bY === mB[4] || PQ || (PQ = GY((() => {
              if (AQ !== mB[3] && (0, cv.P)(bY) !== AQ) return mB[67];
              for (let YY = mB[6]; YY < LQ[mB[1]]; YY++)
                if ((0, cv[mB[196]])(cv[mB[219]], bY, [LQ[YY]])) return mB[67];
              for (let YY = mB[6]; YY < mQ[mB[1]]; YY++)
                if (bY[mQ[YY]] !== mB[4] && bY[mQ[YY]] !== mB[3]) return mB[67];
              return mB[11]
            })))
          })(), FB((() => !oB(HY[vY][mB[232]][mB[232]](), pY))) && (UQ = UQ === Jb[mB[220]][mB[242]] ? Jb[mB[220]][mB[242]] : Jb[mB[220]].Fr), FB((() => !oB(HY[vY][mB[232]](), pY))) && (UQ = Jb[mB[220]][mB[242]])), {
            flags: YY ? Jb[mB[209]].Butto : mB[6],
            values: [
              [Jb[mB[243]].PhysicsVersion, sQ],
              [Jb[mB[243]]["Inbuil" + mB[244] + mB[245]], nQ],
              [Jb[mB[243]]["AltCom" + mB[246]], MQ],
              [Jb[mB[243]]["ProbeUsedPro" + mB[236]], NQ()]
            ]
          }
        }
      }
    };
    const cB = "[bloxd-wasm-client]";
    (0, nb.m)(Pq.M);
    const hB = "bloxdWasmDownloadFailed",
      wB = fl.c,
      dB = "boot",
      gB = "playSources",
      zB = "wasmBuild",
      iB = "bloxd-wasm-playable-legacy",
      uB = 1048576,
      OB = 8 * uB,
      WB = 1006,
      tB = 1e3,
      EB = "You lost connection to the server.",
      UB = "general:lostConnection",
      NB = 1048576,
      IB = 5e3,
      sB = 100,
      nB = [2e3, 1e4, 3e4],
      MB = 3e4,
      aB = 1500;
    let XB = null,
      TB = null,
      RB = !1,
      SB = !1,
      JB = !1,
      kB = null,
      YV = null,
      QV = null,
      bV = null,
      lV = null,
      HV = null,
      vV = null;
    const qV = new class {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = YY, this.soundOn = QY, this.now = bY, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(YY) {
        var QY;
        this.stopped || (null === (QY = this.player) || void 0 === QY || QY.preload(YY))
      }
      endSession() {
        var YY, QY;
        null === (YY = this.player) || void 0 === YY || YY.liftMuffle(), null === (QY = this.player) || void 0 === QY || QY.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var YY;
        null === (YY = this.player) || void 0 === YY || YY.freeSoundsAfterGame()
      }
      load(YY) {
        if (null !== this.player || this.stopped) return;
        this.player = YY, YY.setMaster(this.master, this.soundOn);
        const QY = this.now(),
          bY = this.local;
        this.local = [];
        for (const HY of bY)
          if (!(HY.stopped || !HY.loop && QY - HY.at >= 300)) try {
            this.start(HY, YY, QY)
          } catch (lY) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", lY)
          }
      }
      start(YY, QY, bY) {
        const {
          name: lY,
          pos: HY,
          ear: vY,
          maxHearDist: qY,
          refDistance: BY,
          loop: VY,
          fade: yY
        } = YY, pY = QY.playGame(lY, Xb(YY, bY), HY, vY, qY, BY, VY);
        if (YY.sound = pY, 1 !== YY.rate && pY.rate(YY.rate), null !== YY.panner && pY.setPannerAttr(YY.panner), null !== YY.moved && pY.setPosition(YY.moved), null !== YY.muffle && pY.setMuffle(YY.muffle), null !== yY && bY - yY.at < yY.ms) {
          const QY = ab(this.master);
          QY > 0 ? pY.fade(0, YY.volume * QY, yY.at + yY.ms - bY) : pY.setRelativeVolume(YY.volume)
        }
      }
      onAudioEvent(YY, QY, bY, lY) {
        var HY, vY;
        return null === (HY = null === (vY = this.player) || void 0 === vY ? void 0 : vY.onAudioEvent(YY, QY, bY, lY)) || void 0 === HY || HY
      }
      applyListener(YY) {
        var QY;
        null === (QY = this.player) || void 0 === QY || QY.applyListener(YY)
      }
      playGame(YY, QY, bY, lY, HY, vY, qY) {
        if (this.stopped) return Mb.c;
        if (this.player) return this.player.playGame(YY, QY, bY, lY, HY, vY, qY);
        const BY = this.now();
        this.local = this.local.filter((YY => !YY.stopped && (YY.loop || BY - YY.at < 300)));
        const VY = {
          name: YY,
          volume: ab(QY),
          fade: null,
          pos: bY && [bY[0], bY[1], bY[2]],
          ear: lY && [lY[0], lY[1], lY[2]],
          maxHearDist: HY,
          refDistance: vY,
          loop: qY,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: BY,
          stopped: !1,
          sound: null
        };
        this.local.push(VY);
        const yY = {
          stop: () => {
            var YY;
            return VY.stopped = !0, null === (YY = VY.sound) || void 0 === YY || YY.stop(), yY
          },
          fade: (YY, QY, bY) => {
            if (VY.sound) return VY.sound.fade(YY, QY, bY), yY;
            const lY = ab(this.master),
              HY = ab(lY > 0 ? QY / lY : QY > 0 ? VY.volume : 0),
              vY = this.now(),
              qY = Xb(VY, vY);
            return VY.volume = HY, VY.fade = bY > 0 && qY !== HY ? {
              from: qY,
              at: vY,
              ms: bY
            } : null, yY
          },
          rate: YY => (VY.sound ? VY.sound.rate(YY) : VY.rate = YY, yY),
          getVolume: () => VY.sound ? VY.sound.getVolume() : VY.volume * ab(this.master),
          getRelativeVolume: () => VY.sound ? VY.sound.getRelativeVolume() : VY.volume,
          setRelativeVolume: YY => (VY.sound ? VY.sound.setRelativeVolume(YY) : (VY.volume = ab(YY), VY.fade = null), yY),
          setPannerAttr: YY => (VY.sound ? VY.sound.setPannerAttr(YY) : VY.panner = {
            ...YY
          }, yY),
          setPosition: YY => (VY.sound ? VY.sound.setPosition(YY) : VY.moved = [YY[0], YY[1], YY[2]], yY),
          setMuffle: YY => (VY.sound ? VY.sound.setMuffle(YY) : VY.muffle = YY, yY)
        };
        return yY
      }
      setMaster(YY, QY) {
        var bY;
        this.master = YY, this.soundOn = QY, null === (bY = this.player) || void 0 === bY || bY.setMaster(YY, QY)
      }
      stop() {
        var YY;
        this.stopped = !0, null === (YY = this.player) || void 0 === YY || YY.stopAll();
        for (const QY of this.local) QY.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, Cb.e)(), !0);
    let BV = {
        wasm: "unknown",
        client: String(EQ.e)
      },
      VV = null,
      yV = !1,
      pV = () => {};

    function ZV() {
      return new Promise((YY => {
        pV = QY => {
          yV = !0, YY(QY)
        }
      }))
    }
    let fV = ZV(),
      CV = () => {};
    const oV = new Promise((YY => {
      CV = YY
    }));
    let FV, xV = null,
      KV = null,
      eV = null,
      DV = null;
    const GV = function(YY) {
      let {
        load: QY,
        coreReady: bY,
        prestartWorldgen: lY,
        markLoaded: HY
      } = YY;
      const vY = new Set,
        qY = function(YY, bY) {
          let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return QY(YY).then((() => {
            lY() && HY({
              atMs: performance.now(),
              by: bY
            })
          }))
        };
      return {
        ahead: (YY, QY) => {
          const HY = qY(YY, "ahead", QY);
          vY.add(HY), HY.catch((() => {})).finally((() => {
            vY.delete(HY)
          })), bY().then((bY => {
            null !== bY && QY() && lY(YY)
          }))
        },
        forJoin: YY => {
          const QY = qY(YY, "join");
          return 0 === vY.size ? QY : QY.catch((() => qY(YY, "join")))
        }
      }
    }({
      load: YY => (0, kY.o)(qV, YY),
      coreReady: () => fV,
      prestartWorldgen: AV,
      markLoaded: FY.t
    });

    function AV(YY) {
      var QY;
      (function(YY) {
        const QY = (0, Bl.Wb)(YY);
        return "greenville" === QY ? !(0, Bl.Pb)(YY) : "classic" !== QY ? QB.has(QY) : !(0, UQ.m)(YY) && !bB.has((0, Bl.Pb)(YY))
      })(YY) && (null === (QY = eV) || void 0 === QY || QY.prestart())
    }
    let LV = null,
      mV = null,
      PV = null,
      rV = null,
      jV = null,
      cV = null,
      hV = null,
      wV = null,
      dV = null,
      gV = null,
      zV = null,
      iV = null,
      uV = null,
      OV = null,
      WV = null,
      tV = !1,
      EV = null;
    const UV = new Set,
      NV = new Set;

    function IV(YY) {
      if (!UV.has(YY)) {
        UV.add(YY);
        for (const bY of NV) try {
          bY(YY)
        } catch (QY) {
          console.error(`${cB} a startup listener threw`, QY)
        }
      }
    }

    function sV(YY) {
      tV = !0, YY.isStopped || IV("texturesIn")
    }
    let nV = 1,
      MV = -1 / 0;
    const aV = 1 << 25;
    let XV = -1 / 0,
      TV = -1 / 0,
      RV = !1,
      SV = null,
      JV = !1,
      kV = !1,
      Yy = 0,
      Qy = 0,
      by = null,
      ly = !1;
    const Hy = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let vy = 0,
      qy = 0,
      By = null,
      Vy = null,
      yy = null,
      py = null;
    const Zy = new WeakMap;
    let fy = null,
      Cy = null,
      oy = !1,
      Fy = null,
      xy = null,
      Ky = null,
      ey = null,
      Dy = null,
      Gy = null,
      Ay = 0;
    const Ly = new Set;
    let my = 0,
      Py = 0,
      ry = 0,
      jy = null,
      cy = null,
      hy = null,
      wy = null,
      dy = -1 / 0,
      gy = -1 / 0,
      zy = null;
    const iy = new Set;
    let uy = !1,
      Oy = null;
    const Wy = new Map,
      ty = new Set;
    let Ey = !1,
      Uy = null;
    const Ny = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Iy = null,
      sy = !1,
      ny = YY => (YY[0] !== nq.d.Board && YY[0] !== nq.d.Leaderboard || (sy = !0), [0, 0]),
      My = () => {},
      ay = () => {},
      Xy = null,
      Ty = null;
    const Ry = new class {
      constructor(YY) {
        this.reached = YY, this.next = 1
      }
      observe(YY) {
        if (!(YY < this.next)) {
          for (; this.next <= YY;) this.next *= 2;
          this.reached(YY)
        }
      }
    }((YY => {
      console.warn(`${cB} chunk cancels from the server this session: ${YY}`)
    }));
    let Sy = 1,
      Jy = null,
      ky = null,
      Yp = null,
      Qp = null,
      bp = null,
      lp = null,
      Hp = null,
      vp = null,
      qp = null,
      Bp = !1,
      Vp = !1,
      yp = 0;
    const pp = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(YY, QY) {
        let {
          activated: bY,
          joining: lY,
          joined: HY
        } = QY;
        if (null !== bY && bY !== this.join && (this.join = bY, this.marked = 0), null === this.join || (null === lY ? !HY : lY !== this.join)) return 0;
        const vY = YY & HH & ~this.marked;
        return this.marked |= vY, vY
      }
    };
    let Zp = null,
      fp = !1,
      Cp = null,
      op = null;
    const Fp = new bH.c(new xl.c),
      xp = new lH.b(new xl.c, {
        request: YY => requestAnimationFrame(YY),
        cancel: YY => {
          cancelAnimationFrame(YY)
        }
      }, (() => {
        ep && (document.removeEventListener("visibilitychange", If), window.removeEventListener("pagehide", sf))
      }));
    let Kp = !1,
      ep = !1,
      Dp = "",
      Gp = null;
    const Ap = new class {
      constructor(YY) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !YY
      }
      get watching() {
        return null !== this.game
      }
      joined(YY) {
        this.firstSeen ? YY !== this.game && (this.game = null) : null !== YY && (this.firstSeen = !0, this.game = YY)
      }
      frame(YY, QY) {
        const bY = this.game;
        return null === bY ? null : YY === bY ? (this.game = null, null) : function(YY) {
          const QY = kb.V.PlayerBound | kb.Y.PlayerChunk;
          return (YY & QY) === QY
        }(QY) ? (this.game = null, bY) : null
      }
    }(vH.h);
    let Lp = null,
      mp = !1,
      Pp = !1;
    const rp = new class {
        constructor(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wb.g;
          this.Rp = YY, this.hidden = QY, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(YY) {
          this.end(), this.countdown = new Wb.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !YY()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var YY;
          null === (YY = this.countdown) || void 0 === YY || YY.stop(), this.countdown = null, this.show(null)
        }
        restoring(YY) {
          this.restoringShown = YY, this.show(this.stuck)
        }
        show(YY) {
          this.stuck = YY;
          const QY = this.restoringShown ? null : YY;
          QY !== this.published && (this.published = QY, this.Rp(QY))
        }
      }((YY => {
        VY.n.Rp(FY.h, YY)
      })),
      jp = new class {
        constructor(YY) {
          this.Rp = YY, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(YY, QY) {
          this.watched.has(YY) || (this.watched.add(YY), YY.addEventListener("webglcontextlost", (() => {
            QY() && this.deviceLost()
          })), YY.addEventListener("webglcontextrestored", (() => {
            QY() && (this.lossPending = !1)
          })))
        }
        frame(YY, QY, bY) {
          (0, Gb.d)(YY) && (this.lossPending = !1);
          const lY = bY - this.lastFrameMs;
          this.lastFrameMs = bY, this.lossPending && QY && (0, Gb.i)(YY) ? (null === this.undrawnSinceMs || lY > 1e3) && (this.undrawnSinceMs = bY) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && bY - this.undrawnSinceMs >= 2e3)
        }
        hold(YY) {
          this.held = YY, this.show(YY || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(YY) {
          YY !== this.shown && (this.shown = YY, this.Rp(YY))
        }
      }((YY => {
        VY.n.Rp(FY.q, YY), rp.restoring(YY)
      })),
      cp = new class {
        constructor(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.HZ = YY, this.now = QY, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(YY, QY) {
          this.watched.has(YY) || (this.watched.add(YY), YY.addEventListener("webglcontextlost", (() => {
            QY() && this.contextLost()
          })), YY.addEventListener("webglcontextrestored", (() => {
            QY() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(YY, QY) {
          (0, Gb.i)(YY) && QY && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(YY) {
          const QY = this.lastRestore;
          return null !== QY && YY - QY.atMs < 3e4 ? QY : null
        }
        contextRestored() {
          const YY = this.take();
          if (null === YY) this.lastRestore = null;
          else {
            var QY, bY;
            const lY = this.unheldRestore(YY.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (QY = null === lY || void 0 === lY ? void 0 : lY.firstLostAtMs) && void 0 !== QY ? QY : YY.lostAtMs,
              asked: null !== (bY = null === lY || void 0 === lY ? void 0 : lY.asked) && void 0 !== bY && bY || YY.asked
            };
            const HY = YY.asked ? "restore_context" : "natural";
            this.HZ(`webgl_restored_${HY}_${YY.delay}`, `WebGL2 context restored (${HY}, wasm)`)
          }
        }
        gaveUp() {
          const YY = this.take();
          if (null !== YY) {
            var QY;
            const bY = this.unheldRestore(YY.lostAtMs),
              lY = null === bY ? YY.delay : (0, Ab.j)(this.now() - bY.firstLostAtMs),
              HY = YY.asked || null !== (QY = null === bY || void 0 === bY ? void 0 : bY.asked) && void 0 !== QY && QY ? "restore_tried" : "restore_untried";
            this.HZ(`webgl_rejoin_${HY}_${lY}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const YY = this.lostAtMs;
          return null === YY ? null : (this.lostAtMs = null, {
            lostAtMs: YY,
            delay: (0, Ab.j)(this.now() - YY),
            asked: this.asked
          })
        }
      }(El.reportRenderRecovery),
      hp = new class {
        constructor(YY) {
          var QY, bY, lY, HY;
          this.deps = YY, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (QY = YY.storage) && void 0 !== QY ? QY : nY.m, this.now = null !== (bY = YY.now) && void 0 !== bY ? bY : performance.now.bind(performance), this.wallNow = null !== (lY = YY.wallNow) && void 0 !== lY ? lY : Date.now, this.setTimer = null !== (HY = YY.setTimer) && void 0 !== HY ? HY : (YY, QY) => {
            setTimeout(YY, QY)
          }
        }
        watch(YY, QY) {
          this.watched.has(YY) || (this.watched.add(YY), YY.addEventListener("webglcontextlost", (() => {
            QY() && this.lost()
          })), YY.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const YY = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = YY, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = YY, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const YY = this.now(),
            QY = ++this.generation;
          this.setTimer((() => {
            QY === this.generation && this.end("restored", YY)
          }), 3e4)
        }
        reload(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (QY ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void YY();
          this.heldReload = YY, this.deps.hold(!0);
          const bY = ++this.generation,
            lY = () => this.lastLostAtMs + xb.c + 5e3,
            HY = () => {
              this.setTimer(vY, Math.max(0, Math.min(5e3, lY() - this.now())))
            },
            vY = () => {
              bY === this.generation && (this.deps.probe() ? this.release("cleared_reload", YY) : this.now() >= lY() ? this.release("gave_up", YY) : HY())
            };
          HY()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const QY = (0, mb.h)(this.storage);
          null !== QY && this.writeMarker(YY ? {
            lostAt: QY.lostAt
          } : {
            ...QY,
            leftAt: this.wallNow()
          })
        }
        release(YY, QY) {
          this.end(YY), QY()
        }
        end(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const bY = this.firstLostAtMs;
          if (this.clear(), null !== bY) {
            const {
              code: lY,
              message: HY
            } = (0, mb.m)(YY, QY - bY);
            this.deps.HZ(lY, HY)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(mb.e)
        }
        writeMarker(YY) {
          this.storage.setItem(mb.e, YY)
        }
      }({
        HZ: El.reportRenderRecovery,
        probe: () => Pb("rust_webgl1" === (0, Pq.M)()),
        hold: YY => {
          jp.hold(YY)
        }
      });
    let wp = !1,
      dp = !0,
      gp = null,
      zp = null,
      ip = 0,
      Op = !1,
      Wp = !1,
      tp = null,
      Ep = null,
      Up = null,
      Np = !1,
      Ip = null,
      sp = 0;

    function np() {
      if (null === Jy) return null;
      const {
        canvas: YY,
        element: QY,
        backend: bY
      } = Jy, lY = {
        canvas: QY,
        renderer: sb.c[bY]
      };
      return YY === QY ? lY : {
        ...lY,
        contextEvents: YY,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: YY
      }
    }

    function Mp() {
      return QV ??= Promise.all([bY.e(199), bY.e(104), bY.e(119), bY.e(273), bY.e(292), bY.e(179), bY.e(125), bY.e(270), bY.e(271), bY.e(107), bY.e(56), bY.e(178), bY.e(295), bY.e(82)]).then((() => bY(54759))).then((YY => (YV = YY, Object.assign(globalThis, {
        bloxdPreviewPage: YY.pagePreviews()
      }), YY)), (YY => {
        throw QV = null, YY
      })), QV
    }

    function ap() {
      return kB ??= bY.e(80).then((() => bY(55754))).catch((YY => {
        throw kB = null, new kY.c(YY)
      })), kB
    }
    class Xp {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(YY) {
        return null !== this.host ? YY(this.host) : Mp().then((QY => (this.host ??= new QY.WasmPreviewHost(QY.pagePreviews()), YY(this.host))))
      }
      openMob(YY) {
        return this.open((QY => QY.openMob(YY)))
      }
      openPet(YY) {
        return this.open((QY => QY.openPet(YY)))
      }
      openMobLineup(YY) {
        return this.open((QY => QY.openMobLineup(YY)))
      }
      openCharacter(YY, QY) {
        return this.open((bY => bY.openCharacter(YY, QY)))
      }
    }

    function Tp() {
      JB || (JB = !0, Cq.f.setHost(new Xp), (0, sl.k)(), lq.d.setFollower(yf), Object.assign(globalThis, {
        bloxdPreviews: Cq.f
      }))
    }

    function Rp() {
      Mp().then((YY => {
        YY.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Sp() {
      let YY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (SB) return;
      SB = !0, wp = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), dp = !wp, console.info(`${cB} starting`), wp && !(0, Kl.g)(window.location.pathname) || Uf(), RB || (RB = !0, (0, FY.fb)(new Ub(AZ, wZ, np)), (0, CY.q)(new Nb), (0, FY.eb)(new Ib((() => performance.now() - MV))), (0, FY.W)()), wp && VY.n.subscribe("appManagerUpdated|gameState", GZ), Tp(), (0, El.setCrashScreen)(qC), (0, Mv.k)(), (0, fb.o)();
      let QY = null;
      try {
        QY = LB("de9xt95yzec", (() => {
          var YY, QY;
          return null !== (YY = null === (QY = xV) || void 0 === QY ? void 0 : QY.ws) && void 0 !== YY ? YY : null
        }), YY, "msnwjhtovz")
      } catch (lY) {
        console.error(`${cB} probes`, lY)
      }
      const bY = function() {
        const YY = (0, Pv.m)(),
          QY = (0, Pv.i)();
        let bY = !1;
        return lY => {
          YY && !bY && (bY = !0, (0, El.reportStaleBuildReload)(YY, QY, lY))
        }
      }();
      Zf(), wp || function() {
        const YY = function(YY) {
          var QY;
          const bY = new URLSearchParams(YY),
            lY = bY.get("game");
          return lY ? {
            game: lY,
            lobby: null !== (QY = bY.get("lobby")) && void 0 !== QY ? QY : null
          } : null
        }(window.location.search);
        if (YY) return (0, UQ.m)(YY.game) && Zf().request(), void QZ(YY.game, YY.lobby);
        const QY = new URLSearchParams(window.location.search).get("ws");
        if (!QY) return;
        fV.then((YY => {
          YY && async function(YY, QY) {
            try {
              await (0, kY.j)(YY), Fy = uZ(new WebSocket(QY)), null !== Fy && Hq.d.setGame(null), kp()
            } catch (lY) {
              console.error(`${cB} ?ws=${QY} did not attach`, lY)
            }
          }(YY, QY)
        }))
      }(), tp = QY, Jp(QY, bY)
    }

    function Jp(YY, QY) {
      (async function(YY) {
        var QY, lY, HY, vY, qY, BY;
        sp > 0 && (wY = sp, dY = performance.now(), mY = null, PY = null, jY = "previews", cY = null, hY = !1, (0, El.setCrashCoreRecycles)(sp));
        if ("undefined" === typeof WebAssembly) return SZ("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const yY = (0, Pq.$)();
        let pY = await (0, Pq.X)();
        if (kZ(pY) && function() {
            const YY = Date.now();
            return !(0, JQ.v)((0, JQ.y)(), Yf, YY, JQ.b) && (0, JQ.r)(Yf, YY, JQ.b)
          }()) {
          const YY = Qf(pY, yY),
            QY = await async function(YY) {
              let {
                decline: QY,
                detail: bY,
                details: lY
              } = YY;
              console.warn(`${cB} ${bY}: waiting for a WebGL context`);
              const HY = performance.now(),
                vY = await hq({
                  sleep: (YY, QY) => (0, yb.b)(YY, QY).catch((() => {})),
                  repick: async () => {
                    const YY = await (0, Pq.bb)();
                    return kZ(YY) ? null : {
                      Jf: YY
                    }
                  },
                  showScreen: YY => {
                    const bY = (0, zQ.k)("blockedAfterLoss" === QY ? "graphicsLost" : "noContext");
                    return WQ({
                      ...bY,
                      cancel: wp ? bY.cancel : null
                    }, YY)
                  }
                }),
                qY = String(Math.round(performance.now() - HY));
              if (null === vY.picked) {
                const YY = vY.gaveUp ? "waited" : "left";
                return (0, El.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: vY.tries,
                  detail: `${bY}; ${YY}`,
                  details: {
                    ...lY,
                    waitedMs: qY
                  }
                }), vY.gaveUp ? {
                  gaveUp: !0
                } : ((0, GQ.e)("/"), null)
              }
              const {
                Jf: BY
              } = vY.picked;
              if (!(0, fl.D)(BY)) {
                var VY;
                const YY = null !== (VY = null === BY || void 0 === BY ? void 0 : BY.backend) && void 0 !== VY ? VY : "none";
                (0, El.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: vY.tries,
                  detail: bY,
                  details: {
                    ...lY,
                    backend: YY,
                    waitedMs: qY
                  }
                }), null !== BY && (0, Pq._)(BY.backend)
              }
              return vY.picked
            }(YY);
          if (null === QY) return null;
          if ("gaveUp" in QY) return (0, El.setCrashBackend)("unsupported"), SZ("browser", YY.decline, YY.detail, {
            ...YY.details,
            afterWait: "true"
          }), null;
          pY = QY.Jf
        }
        const ZY = await async function(YY, QY) {
          const bY = (0, fl.D)(YY) ? Qf(YY, QY) : null;
          if (null === bY || void 0 === bY || !bY.retries) return YY;
          console.warn(`${cB} ${bY.detail}: picking again in ${JZ} ms`), await new Promise((YY => {
            setTimeout(YY, JZ)
          }));
          const lY = await (0, Pq.bb)();
          if (!(0, fl.D)(lY)) {
            var HY;
            (0, El.reportNoBackendRetry)("reprobed", bY.decline, bY.detail, {
              ...bY.details,
              backend: null !== (HY = null === lY || void 0 === lY ? void 0 : lY.backend) && void 0 !== HY ? HY : "none"
            }), null !== lY && (0, Pq._)(lY.backend)
          }
          return lY
        }(pY, yY);
        if ((0, El.setCrashBackend)((0, fl.D)(ZY) ? "unsupported" : null !== (QY = null === ZY || void 0 === ZY ? void 0 : ZY.backend) && void 0 !== QY ? QY : "none"), (0, fl.D)(ZY)) return function(YY) {
          let {
            decline: QY,
            detail: bY,
            details: lY,
            retries: HY
          } = YY;
          if (HY && (0, SQ.l)()) return (0, El.reportNoBackendRetry)("reload", QY, bY, lY), void Hf(`${bY}, again after ${JZ} ms`);
          SZ("browser", QY, bY, HY ? {
            ...lY,
            afterReload: String(SQ.v)
          } : lY)
        }(Qf(ZY, yY)), null;
        if ((0, cH.p)("render")) try {
          const {
            startRenderDebug: YY
          } = await Promise.all([bY.e(104), bY.e(64)]).then((() => bY(7262)));
          YY(ZY)
        } catch (EQ) {
          console.warn("The render debug topic didn't load", EQ)
        }
        if ((0, cH.p)("renderlite")) try {
          const {
            startRenderLite: YY
          } = await Promise.all([bY.e(329), bY.e(65)]).then((() => bY(55768)));
          Qp = YY(ZY)
        } catch (EQ) {
          console.warn("The renderlite debug topic didn't load", EQ)
        }
        if ((0, cH.p)("stall")) try {
          const {
            startStallDebug: YY
          } = await bY.e(74).then((() => bY(55773)));
          bp = YY()
        } catch (EQ) {
          console.warn("The stall debug topic didn't load", EQ)
        }
        if ((0, cH.p)("spawn")) try {
          const {
            SpawnDebug: YY
          } = await bY.e(73).then((() => bY(55781)));
          lp = new YY({
            position: YY => {
              const QY = (0, kY.i)();
              return !(null === QY || void 0 === QY || !QY.isCoreRunning) && QY.api.readPosition(QY.api.localId, YY)
            },
            chunkLoaded: (YY, QY, bY) => {
              var lY, HY;
              return null !== (lY = null === (HY = (0, kY.i)()) || void 0 === HY ? void 0 : HY.chunks.isLoaded(YY, QY, bY)) && void 0 !== lY && lY
            }
          })
        } catch (EQ) {
          console.warn("The spawn debug topic didn't load", EQ)
        }
        if ((0, cH.p)("playercount")) try {
          const {
            startPlayerCountDebug: YY
          } = await Promise.all([bY.e(330), bY.e(62)]).then((() => bY(55784)));
          YY()
        } catch (EQ) {
          console.warn("The playercount debug topic didn't load", EQ)
        }
        if ((0, cH.p)("renderprobe")) try {
          const {
            startRenderProbe: YY
          } = await bY.e(66).then((() => bY(55786)));
          YY(ZY)
        } catch (EQ) {
          console.warn("The renderprobe debug topic didn't load", EQ)
        }
        if ("webgl" === (null === ZY || void 0 === ZY ? void 0 : ZY.backend) && wp && "address" !== SQ.p.reason) {
          const YY = (0, Av.e)(ZY);
          null !== YY && (0, kQ.f)(YY)
        }
        const CY = null !== (lY = null === ZY || void 0 === ZY ? void 0 : ZY.backend) && void 0 !== lY ? lY : null;
        Ny.adapter = null !== (HY = null === ZY || void 0 === ZY ? void 0 : ZY.adapter) && void 0 !== HY ? HY : null, Ny.boundAtMs = null, Ny.indirectHangs = null, Ny.restoresSkipped = null;
        const oY = !(0, fl.Mb)();
        null === ZY || (0, fl.U)(ZY.reason) || console.info(`${cB} drawing with ${ZY.backend}: ${ZY.reason}`);
        const xY = (0, Pq.J)();
        zY("previews"), CV(!0), (0, kY.s)((YY => {
          try {
            null !== CY && (Xy = YY.startSkyFeed, Bf(), function(YY) {
              var QY, bY;
              ny = YY.rasterText, Ky = YY.setTextLocalPlayer, YY.setTextLocalPlayer(null !== (QY = null === (bY = xy) || void 0 === bY ? void 0 : bY.info.playerDbId) && void 0 !== QY ? QY : null), My = YY.drainTextRerasters, ay = YY.loadTextIcons, YY.warmText((() => Bp)), YY.textChanged(sy), Bp && setTimeout(ay, 0)
            }(YY), Ty = YY.startShellAnalytics, Kf())
          } finally {
            Wp || (Hp = YY.followMenuPrefs({
              setSoundPrefs: gZ,
              setEnvPrefs: zZ,
              setUiPrefs: dZ,
              setLookPrefs: iZ
            }), vp = YY.watchTouchWalkKeys(kY.i))
          }
        })), (0, kY.n)(qV).catch((YY => {
          console.warn(`${cB} the game code did not load: a join asks again`, YY)
        }));
        const KY = (0, Pq.r)(ZY);
        let eY, DY;
        KY.catch((() => {}));
        const GY = (0, Jl.b)();
        "loading" === (0, IQ.r)() && (uY(), zY("load"));
        try {
          const YY = null === CY ? null : await (await Mp()).pagePreviews().beginSession();
          eY = function(YY) {
              const QY = null !== YY && void 0 !== YY ? YY : document.createElement("canvas");
              QY.id = "wasm-game-canvas", (0, Oq.p)();
              const bY = (0, Eb.g)(),
                lY = (0, Eb.j)(bY);
              QY.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, uq.d)(QY, lY), (0, Eb.d)(QY, bY), QY.width = lY.bufferWidth, QY.height = lY.bufferHeight;
              const HY = document.createElement("div");
              return HY.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", HY.append(QY), LZ(HY, dp), gp = HY, document.body.append(HY), QY
            }(YY), DY = EH(eY, GY, "webgl" === CY, null === YY && null === (0, Pq.T)()), zp = {
              surface: DY,
              backend: CY
            }, cp.watch(DY, YC), hp.watch(DY, YC),
            function(YY) {
              if (ZC.has(YY)) return;
              ZC.add(YY), YY.addEventListener("webglcontextlost", (() => {
                var QY;
                if (!pC(YY)) return;
                const bY = null !== py && Tf(),
                  lY = null === (QY = window.bloxdRenderDebug) || void 0 === QY ? void 0 : QY.vaos;
                setTimeout((() => {
                  var YY, QY, HY, vY, qY;
                  null === (YY = Qp) || void 0 === YY || YY.glContextLost(bY, lY, null !== (QY = null !== (HY = !1 === (null === (vY = bV) || void 0 === vY ? void 0 : vY.isStopped) ? bV.addDistanceInUse() : null) && void 0 !== HY ? HY : null === (qY = yC()) || void 0 === qY ? void 0 : qY.horizontal) && void 0 !== QY ? QY : null)
                }), 0)
              }))
            }(DY);
          const QY = DY;
          jp.watch(DY, (() => pC(QY)))
        } catch (UQ) {
          return tY("fetch"), await jC({
            site: zB,
            error: UQ
          }, (() => {
            (0, El.showUnsupported)((0, zQ.s)("fetch"), YB.f.fetch, `the previews did not load: ${String(UQ)}`)
          })), null
        }
        let AY;
        uY(), zY("loading" === (0, IQ.r)() ? "load" : "build");
        try {
          AY = await KY
        } catch (UQ) {
          return tY("fetch"), await jC({
            site: zB,
            error: UQ
          }, (() => {
            (0, El.showUnsupported)((0, zQ.s)("fetch"), YB.f.fetch, `the ${null!==CY&&void 0!==CY?CY:"client"} build did not load: ${String(UQ)}`)
          })), null
        }
        const LY = (0, Pq.l)(),
          rY = !LY && !0 !== nY.m.getItem(hB),
          gY = !LY && "loading" === (0, IQ.r)();
        zY("load"), await (0, rq.c)(AY, {
          reloadFailedDownload: rY
        }), gY && !(0, IQ.I)() && await (0, rq.c)(AY, {
          reloadFailedDownload: rY
        });
        let OY = !1,
          WY = !1;
        const EY = (0, IQ.m)();
        if (!(0, IQ.I)() && ("compile" === EY || "instantiate" === EY) && (0, IQ.E)()) {
          const YY = (0, IQ.f)();
          console.warn(`${cB} the wasm client did not ${EY} here (${YY}): loading it again`);
          const QY = await async function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jq,
              bY = !1,
              lY = 0;
            for (const HY of QY) {
              if (!YY.retryable()) break;
              if (YY.outOfMemory() && (bY = !0, "spent" === YY.stepDownMemory())) return {
                recovered: !1,
                tries: lY,
                outOfMemory: bY,
                spent: !0
              };
              if (await YY.sleep(HY), lY++, await YY.retry()) return {
                recovered: !0,
                tries: lY,
                outOfMemory: bY,
                spent: !1
              }
            }
            return bY ||= YY.outOfMemory(), {
              recovered: !1,
              tries: lY,
              outOfMemory: bY,
              spent: !1
            }
          }({
            sleep: YY => (0, yb.b)(YY),
            outOfMemory: () => (0, Ql.c)((0, IQ.k)()),
            retryable: IQ.E,
            stepDownMemory: () => "instantiate" !== (0, IQ.m)() || !vf() || (0, ul.s)() ? "none" : "halve" === (0, ul.o)() ? "halved" : "spent",
            retry: rq.f
          });
          OY = QY.outOfMemory, WY = QY.spent;
          const {
            tries: bY,
            recovered: lY
          } = QY, HY = lY ? YY : (0, IQ.f)();
          (0, El.reportLoadRecovery)({
            step: "load",
            stage: EY,
            oom: OY,
            outcome: lY ? "recovered" : "gaveUp",
            tries: bY,
            detail: HY
          })
        }
        mY ??= performance.now();
        const UY = BV;
        if (!(0, IQ.I)()) {
          (0, IQ.G)() && "compile" !== EY && "instantiate" !== EY && nY.m.setItem(hB, !0);
          const YY = (0, IQ.m)();
          if (tY("instantiate" === YY || null === YY ? `instantiate_${iY((0,IQ.k)())}` : YY), "call" === YY) vC({
            site: Fl.B,
            error: (0, IQ.k)(),
            header: null
          }, UY);
          else {
            const QY = null !== YY && void 0 !== YY ? YY : "instantiate",
              bY = () => {
                (0, El.showUnsupported)((0, zQ.s)(QY), YB.f[QY], (0, IQ.f)())
              },
              lY = "compile" === EY || "instantiate" === EY ? EY : YY;
            if ("compile" === lY || "instantiate" === lY) {
              const YY = OY || (0, Ql.c)((0, IQ.k)());
              if (wp && (YY && vf() ? !WY && "spent" !== (0, ul.o)(Date.now(), !0) : (0, SQ.l)())) {
                const QY = (0, IQ.f)();
                return (0, El.reportLoadReload)((0, zQ.s)(lY), YB.f[lY], QY), Hf(`the wasm client ${YY?"ran out of memory to":"did not"} ${lY} here (${QY})`), null
              }(0, El.showUnsupported)(YY ? "memory" : (0, zQ.s)(lY), YB.f[lY], (0, IQ.f)())
            } else if ("fetch" === QY) {
              const YY = [AY.url().href, TQ.f.url().href];
              await jC({
                site: zB,
                error: (0, IQ.f)(),
                urls: YY
              }, (() => {
                bY()
              }))
            } else bY()
          }
          return null
        }
        0 === sp && (0, nQ.P)(AY.url()) && (0, El.reportUnstreamedCoreLoad)();
        const NY = (0, IQ.v)();
        let sY, MY = UY;
        zY("core");
        try {
          MY = {
            ...UY,
            wasm: NY.Zf()
          };
          const {
            jf: YY
          } = AY.bindings, QY = YY.Xk();
          if (QY !== Jb.z) return tY("core_other"), vC({
            site: Fl.c,
            error: `core ABI ${QY}, page ABI ${Jb.z}`,
            header: null
          }, MY), null;
          const [bY, lY] = (0, Jb.xe)();
          sY = new YY(bY, lY), Ep = sY
        } catch (UQ) {
          return tY(`core_${iY(UQ)}`), vC({
            site: Fl.c,
            error: UQ,
            header: null
          }, MY), null
        }
        tY("ok"), BV = MY, VV = AY.bindings;
        const aY = new Fl.j(sY, IQ.n, {
          onCrash: YY => {
            var QY;
            null === (QY = Qp) || void 0 === QY || QY.crashed(YY),
              function(YY, QY, bY, lY) {
                if ("webgpu" !== QY || (0, Pq.h)()) return !1;
                const HY = function(YY) {
                  if (YY.site === Fl.g && (0, fl.H)(YY.error)) return "frames_refused";
                  return YY.site === wB && (0, fl.L)(YY.error) ? "start_failed" : null
                }(YY);
                if (null === HY) return !1;
                if (null !== (0, fl.Fb)(HY, lY, (0, ol.d)(YY.error))) return (0, El.countRenderLost)(HY, YY.error, Ny), !1;
                return xb.I.reloaded(null, !1), (0, El.reportRenderReload)("webgpu", "start_failed" === HY ? 0 : 1, bY, {
                  cause: HY,
                  error: YY.error,
                  context: Ny,
                  session: fC(null)
                }), Pf(), !0
              }(YY, CY, MY, oY) || vC(YY, MY)
          },
          onNetEvent: Af,
          onReconnectGrace: XZ,
          onJoinPreloadEnded: aZ,
          onCoreErrors: (YY, QY) => {
            var bY, lY;
            YY.some((YY => {
              let {
                code: QY
              } = YY;
              return QY === Jb.F.RenderDeviceLost
            })) && ((0, Pq.F)(), (0, Kb.f)(), jp.deviceLost(), "webgpu" === CY && ((0, ol.h)(Iy), xb.I.lost())), null === (bY = Qp) || void 0 === bY || bY.coreErrors(YY);
            const HY = () => {
              (0, El.reportCoreErrors)(YY, QY, MY, ((YY, QY) => {
                var bY, lY, HY;
                return YY === Jb.F.EnvUnknownSky ? (0, El.unknownSkyWords)(Yb.c.get("skyBox")) : YY === Jb.F.RenderDeviceLost ? (0, El.deviceLossWords)(QY, Ny.boundAtMs) : (0, Ob.r)(null === (bY = Iy) || void 0 === bY ? void 0 : bY.Tk(YY, QY), null !== (lY = null === (HY = EV) || void 0 === HY ? void 0 : HY.implInJoinedGame()) && void 0 !== lY ? lY : null)
              }))
            };
            YY.some((YY => {
              let {
                code: QY
              } = YY;
              return QY === Jb.F.EnvUnknownSky
            })) ? queueMicrotask(HY) : HY(), null === (lY = EV) || void 0 === lY || lY.coreErrors(YY)
          },
          onRenderReload: (YY, QY, bY) => {
            ! function(YY, QY, bY, lY, HY, vY) {
              var qY;
              if ((0, Pq.h)()) return;
              const BY = QY === Jb._c.WEBGPU,
                VY = lY === Jb._c.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                yY = lY === Jb._c.RESTORE_LOST,
                pY = BY && (0, xb.n)(Ny.adapter, bY, "lost" === VY, yY),
                ZY = (0, ol.l)(Iy);
              null === (qY = Qp) || void 0 === qY || qY.reload(BY, bY, VY, null === ZY || void 0 === ZY ? void 0 : ZY.message);
              const CY = BY ? (0, fl.Fb)(VY, HY, ZY) : null;
              if (null !== CY) {
                (0, El.countRenderLost)(VY, ZY, Ny);
                const QY = void 0 === ZY ? "" : ` (${ZY.message})`;
                return void YY.crash(El.RENDER_RELOAD_SITE, new Error(`${(0,El.renderReloadMessage)("webgpu",VY,bY)} and ${CY}${QY}`))
              }
              const oY = BY ? "webgpu" : "webgl1" === vY ? "webgl1" : "webgl";
              "lost" === VY && (0, Pq.F)();
              if (!BY) {
                if (cp.gaveUp(), !(0, SQ.l)()) {
                  (0, El.countRenderLost)(VY, ZY, Ny);
                  const QY = void 0 === ZY ? "" : ` (${ZY.message})`;
                  return void YY.crash(El.RENDER_RELOAD_SITE, new El.GraphicsLostError(`${(0,El.renderReloadMessage)(oY,VY,bY)} and ${SQ.f}${QY}`))
                }
                console.warn(`${cB} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, El.reportRenderReload)(oY, bY, BV, {
                from: "game",
                cause: VY,
                restoreLost: yY,
                adapterRemembered: pY,
                error: ZY,
                context: Ny,
                session: fC(YY.sunShadowsHeld())
              }), (0, Pq.w)();
              const FY = (0, fY.f)();
              let xY = !1;
              const KY = () => {
                xY || (xY = !0, BY && "lost" !== VY ? Pf() : hp.reload(Pf, BY))
              };
              let eY = null;
              const DY = (0, fY.t)((() => {
                null !== eY && clearTimeout(eY), FY ? setTimeout(KY, mf) : KY()
              }));
              !xY && FY && (eY = setTimeout((() => {
                DY(), KY()
              }), Lf))
            }(aY, YY, QY, bY, oY, CY)
          },
          onEnvEvent: YY => {
            var QY;
            YY.kind === Jb.Q.SkyImages ? null === (QY = iV) || void 0 === QY || QY.onEvent(YY.payload) : YY.kind === Jb.Q.EnvLighting && (uV = 1 === YY.payload[0])
          },
          onImages: YY => {
            var QY;
            null === (QY = OV) || void 0 === QY || QY.onEvent(YY)
          },
          onModelRequest: YY => {
            var QY;
            null === (QY = dV) || void 0 === QY || QY.request(YY)
          },
          onModelTaken: (YY, QY) => {
            var bY;
            null === (bY = dV) || void 0 === bY || bY.taken(YY, QY)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(YY, QY) {
                const bY = vV;
                if (null === bY || YY.isStopped) return;
                bY.restore((YY => {
                  (0, El.reportTerrainTextureFailure)(YY, QY)
                })).then((QY => {
                  !1 !== QY || YY.isStopped ? !0 === QY && console.info(`${cB} terrain textures handed over again after the renderer lost them`) : console.warn(`${cB} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(aY, MY)
            }))
          },
          onKeepAlive: YY => {
            const QY = null === py ? void 0 : Zy.get(py);
            void 0 !== QY && wv(QY, YY)
          },
          onSends: () => {
            ! function(YY) {
              const QY = performance.now();
              if (YY.forEachNetOut(Jf), Xf(YY), (0, Fl.Q)(YY, {
                  worldgen: eV,
                  mesh: LV
                }), null !== ky) try {
                ky.sendsWent(YY, QY, performance.now())
              } catch (UQ) {
                Gf(UQ)
              }
            }(aY)
          }
        }, "webgpu" === CY);
        if (bV = aY, null === (vY = tb.wasmNetReady) || void 0 === vY || vY.call(tb, (() => aY.isStopped ? 0 : aY.netKeptFrames)), null !== YY) {
          aY.setAntiCheatProbes(eB(IQ.n, YY.checks)), YY.watchHeld(GB.CoreFrame, (() => aY.frame)), YY.watchHeld(GB.GlueFrame, (() => sY.frame));
          const QY = function(YY, QY) {
            const bY = new DB(QY);
            let lY = !1;
            bY.AZ(YY.AZ());
            const HY = (0, cv._)((() => {
              bY.AZ(YY.AZ())
            }), AB);
            let vY = 6 * (0, cv.Q)() | 0;
            const qY = () => {
              ++vY < 6 || (vY = 0, YY.checks.stackCheck() && (lY = !0))
            };
            (0, ZB.h)(qY);
            const BY = () => {
              const QY = YY.checkPadCall();
              0 !== QY && bY.setFlags(QY)
            };
            return (0, pB.i)(BY), {
              onSend: qY,
              beforeFrame: () => {
                lY && bY.originStackHit() && (lY = !1)
              },
              onEvent: QY => {
                const lY = YY.checkEvent(QY);
                bY.value(Jb.i.ProbeUsedProp, YY.usedProp()), 0 !== lY && bY.setFlags(lY)
              },
              stop: () => {
                (0, cv.bb)(HY), (0, ZB.g)(qY), (0, pB.f)(BY)
              }
            }
          }(YY, ((YY, QY, bY) => {
            let lY = !1;
            return eC(aY, (() => {
              lY = aY.rings.input.writeRecord(Jb.lb.AntiCheat, YY, QY, bY, 0)
            })), lY
          }));
          aY.isStopped ? QY.stop() : hV = QY
        }
        XB = (YY, QY, bY) => aY.rings.cmd.writeCmd(YY, QY, bY), TB = YY => aY.rings.cmd.growForCmd(YY), ly = !1, Bf(), (0, kY.t)(aY, {
          core: sY,
          memory: IQ.n,
          staleOr: (YY, QY, bY, lY) => jC({
            site: YY,
            error: QY
          }, bY, lY),
          reportReplayFault: (YY, QY) => {
            (0, El.reportReplayFault)(YY, QY, BV)
          },
          reportCameraFault: YY => {
            (0, El.reportCameraDirectorFault)(YY, BV)
          },
          audio: qV,
          options: Yb.c,
          onNetEvent: Af,
          sessionInfo: YY => {
            var QY;
            return (null === (QY = xy) || void 0 === QY ? void 0 : QY.conn) === YY ? xy.info : null
          },
          onEventOverflow: eZ,
          replayShaderPack: YY => {
            var QY;
            null === (QY = EV) || void 0 === QY || QY.replay(YY)
          },
          hasPackModel: YY => {
            var QY, bY;
            return null !== (null !== (QY = null === (bY = Vf()) || void 0 === bY ? void 0 : bY.modelUrl(YY)) && void 0 !== QY ? QY : null)
          },
          connectionSuspended: () => {
            var YY, QY;
            return null !== (YY = null === (QY = Dy) || void 0 === QY ? void 0 : QY.resume.isResuming()) && void 0 !== YY && YY
          },
          beforeWrite: () => (!JV && aY.rings.net.cursor > 0 && hf(aY, !1, "all"), !aY.isStopped),
          beforeOp: () => (!JV && aY.netWrittenSinceFrame > 0 && hf(aY, !1, "budget"), !aY.isStopped)
        }), (0, JY.G)({
          lockPointer: () => {
            if (!aH(eY)) return !1;
            try {
              Promise.resolve(eY.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, gQ.c)()
          },
          leaveGame: () => {
            KZ()
          },
          canvas: () => eY
        }), wV = (0, JY.x)((() => {
          var YY;
          const QY = (0, kY.i)();
          null === (YY = (0, kY.q)()) || void 0 === YY || YY.followCursorAim(!0 === (null === QY || void 0 === QY ? void 0 : QY.isSessionLive) ? QY : null)
        })), By && aY.setUiPrefs(By);
        Vy && aY.setEnvPrefs(Vy);
        yy && aY.setLookPrefs(yy);
        const XY = gq ? zq(gq.preventMovement) : null;
        XY && hZ(XY);
        const TY = (0, ul.l)(),
          RY = (0, ul.g)(aY, TY);
        jV = TY.basis, (0, kl.f)((0, nl.b)(null === RY ? null : (0, il.o)(RY), (0, nl.i)())), rV = RY;
        const SY = aQ();
        let YQ = 1 / 0,
          QQ = !0,
          bQ = TY.shedFootprintBytes;
        const lQ = new nv.c(SY, (() => sY.kf()), (YY => {
          aY.crash(Fl.u, YY)
        }));
        mV = lQ, PV = lQ, (0, al.m)(FC), null !== RY && lQ.setCeiling(Math.min((0, nv.h)(RY), YQ, (0, ul.n)()));
        if (QQ) {
          lQ.setShed((YY => {
            const QY = aY.shedMemory("joinReserve" !== YY && "gcPressure" !== YY);
            return null !== QY && (null === rV || QY < rV) && (rV = QY, (0, kl.f)((0, nl.b)((0, il.o)(QY), (0, nl.i)()))), QY
          }), ((YY, QY, bY) => {
            1 === QY ? (0, El.reportMemoryShed)(YY, bY, BV) : console.warn(`${cB} wasm memory: shed again (${YY}): shed ${QY}`, bY.wasmMemoryShed)
          }), (() => aY.addDistanceInUse()));
          const YY = (0, fl.jb)(NY),
            QY = new Mq.e(bQ, {
              storedChunks: () => sY.Rk(),
              gpuBytes: () => {
                var QY;
                return null !== (QY = null === YY || void 0 === YY ? void 0 : YY.G9()) && void 0 !== QY ? QY : 0
              },
              jsHeapBytes: Mq.l,
              jsHeapFloorBytes: (0, Mq.h)((0, Rl.e)())
            });
          lQ.setFootprint(QY),
            function(YY) {
              Vq = YY, yq = null
            }({
              footprint: () => {
                var YY, bY;
                return null !== (YY = null === (bY = QY.last()) || void 0 === bY ? void 0 : bY.totalBytes) && void 0 !== YY ? YY : null
              },
              sheds: () => lQ.shedCount
            }), (0, Sl.h)("wasm", lQ, lC)
        }
        window.addEventListener("pagehide", KC), document.addEventListener("visibilitychange", uf), window.addEventListener("pagehide", Of), window.addEventListener("pagehide", rf), window.addEventListener("pagehide", jf), !1;
        const [HQ, vQ] = (0, Il.h)(), qQ = Zq();
        qp = (0, nl.j)((YY => {
          const QY = (0, nl.p)(YY, (0, nl.i)());
          qQ.setTarget(QY);
          const bY = (0, qq.g)(QY, qQ.distanceCeiling());
          return aY.setChunkAddDistance(bY.horizontal, bY.vertical)
        }), {
          horizontal: HQ,
          vertical: vQ
        }), aY.setAmbientOcclusion(!0 !== nY.k.getItem("disableAmbientOcclusion")), aY.setPoseLod(!0 !== nY.k.getItem(IY.X)), aY.setReleaseHiddenDayNight(function(YY, QY) {
          return "ios" === YY || "rust_webgl1" === QY
        }((0, Xl.pageOperatingSystem)(), (0, Pq.M)())), aY.setDebugLog(Jb.K.Look, !0), aY.setDebugLog(Jb.K.CameraSet, !0), (0, Xq.startLookDebug)("wasm", {
          look: () => aY.takeDebugLog(Jb.K.Look),
          cameraSets: () => aY.takeDebugLog(Jb.K.CameraSet)
        }), (0, cH.p)("remesh") && (aY.setDebugLog(Jb.K.Remesh, !0), BQ = () => aY.takeDebugLog(Jb.K.Remesh), kq = new Jq((0, Tq.k)(), BQ));
        var BQ;
        const VQ = function(YY, QY, bY, lY) {
          const HY = new fv,
            vY = YY => nY.k.getItem(YY);
          HY.sync(vY, QY), (0, Db.C)();
          const qY = (0, VY.p)("customBindingsChanged", (() => {
            HY.sync(vY, QY)
          }));
          (0, BH.i)(QY);
          const BY = new Set,
            yY = (0, JY.x)((() => {
              var YY;
              BY.size > 0 && (0, VH.q)() && !0 === (null === (YY = (0, kY.i)()) || void 0 === YY ? void 0 : YY.localPlayerAlive()) && VY.n.Rp("usedKeyboard")
            })),
            pY = lv.d.heldSizer((() => (0, Eb.p)(YY))),
            ZY = Qv(YY, QY, {
              prevents: YY => HY.prevents(YY) && !(0, VH.I)(),
              keyPressed: YY => {
                HY.moves(YY) && (BY.add(YY), (0, VH.q)() ? VY.n.Rp("usedKeyboard") : vH.h && (0, AQ.j)(AQ.d.get("gameState")) && !(0, VH.x)() && VY.n.Rp(FY.L))
              },
              keyReleased: YY => {
                BY.delete(YY)
              },
              keysReleased: () => {
                BY.clear()
              },
              resized: () => {
                ov.m.measure(YY.getBoundingClientRect()), (0, Hv.q)()
              },
              sizeCanvas: pY,
              watchRenderScale: QY => {
                const bY = (0, Eb.s)(YY, QY),
                  lY = lv.d.onRelease(QY),
                  HY = bv.e.onRelease(QY);
                return () => {
                  bY(), lY(), HY()
                }
              },
              coverHeld: () => bv.e.isHeld(),
              touchStarting: () => {
                ov.m.measure(YY.getBoundingClientRect())
              },
              viewShown: bY,
              touchUiShown: () => AQ.d.get("isTouchScreen"),
              ctrlCombosAreGames: VH.q,
              inspect: (YY, QY, bY) => {
                HY.checks(QY, bY) && lY(YY)
              },
              canLock: () => aH(YY)
            }),
            fY = (0, rl.c)(QY);
          return () => {
            qY(), yY(), (0, BH.i)(null), fY(), ZY()
          }
        }(eY, ((YY, QY, bY, lY, HY) => {
          eC(aY, (() => {
            aY.rings.input.writeRecord(YY, QY, bY, lY, HY)
          })), !kV && (0, Gv.f)(YY, HY) && (0, Gv.e)((() => {
            bV !== aY || Wp || aY.isStopped || !Rf() || hf(aY, !1, "budget", !1)
          }))
        }), (() => dp), (YY => {
          var QY;
          null === (QY = hV) || void 0 === QY || QY.onEvent(YY)
        }));
        if (aY.isStopped) return VQ(), null;
        KV = VQ;
        const yQ = () => !aY.isStopped && !Op;
        if (aY.isStopped) return null;
        Up = (0, IQ.Q)((() => {
          "call" === (0, IQ.m)() && aY.crash(Fl.B, (0, IQ.k)())
        }));
        const pQ = (0, Fl.T)(aY.rings.worker, (() => {
          hf(aY, !1, document.hidden ? "all" : "budget")
        }));
        eV = function(YY, QY, bY) {
          return DC().then((YY => {
            let {
              prefetchWorldgenWorker: QY
            } = YY;
            QY()
          }), (() => {})), new qB({
            module: (0, IQ.p)(),
            decodeSettings: YY => {
              const QY = (0, kY.q)();
              if (null === QY) throw new Error("no game code to decode the world-gen seed with");
              return QY.decodeMapSettings(YY)
            },
            loadWorker: GC,
            onMapWithoutWorldgen: () => {
              AC((YY => {
                let {
                  stopWorldgenWorkerPrefetch: QY
                } = YY;
                QY()
              }))
            },
            onLoadFailed: YY => {
              (0, El.reportWorldgenLoadFailure)(YY, BV)
            },
            onWorkerLost: (YY, QY) => {
              !async function(YY, QY, bY) {
                const lY = YY === lB || YY.startsWith(HB);
                if (!lY || QY) return void bY.HZ(lY);
                const HY = () => {
                  bY.HZ(!0)
                };
                let vY;
                try {
                  vY = await bY.scriptUrl()
                } catch {
                  return void HY()
                }
                await bY.staleOr({
                  site: Fl.H,
                  error: new Error(`a world-gen worker's load failed (${YY}): ${vY}`),
                  urls: [vY]
                }, HY)
              }(YY, QY, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: YY
                  } = await DC();
                  return YY()
                },
                staleOr: (YY, QY) => jC(YY, QY, {
                  stillWanted: bY
                }),
                HZ: QY => {
                  (0, El.reportWorldgenWorkerLost)(YY, QY, BV, {
                    build: (0, Pv.i)(),
                    ageMs: (0, Ml.G)()
                  })
                }
              })
            },
            onStartTimeout: YY => {
              (0, El.reportWorkerStartTimeout)(Fl.H, YY, BV)
            },
            onGaveUp: YY => {
              (0, El.reportWorldgenGaveUp)(YY, BV)
            },
            onMemoryStats: YY => {
              var QY;
              null === (QY = mV) || void 0 === QY || QY.noteWorldgen(YY)
            },
            onMemoryGone: () => {
              var YY;
              null === (YY = mV) || void 0 === YY || YY.worldgenGone()
            },
            write: (bY, lY, HY, vY, qY) => {
              eC(YY, (() => {
                YY.rings.worker.writeWorkerRecord(bY, lY, HY, 0, vY, qY) || YY.crash(Fl.H, `a world-gen record of kind ${lY} did not fit the worker-in ring`)
              })), QY()
            }
          })
        }(aY, pQ, yQ), LV = function(YY, QY) {
          return new Nv({
            module: (0, IQ.p)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: YY
              }, QY] = await Promise.all([bY.e(55).then((() => bY(55818))), Promise.resolve().then((() => bY(105))).then((YY => {
                let {
                  isMobile: QY
                } = YY;
                return QY()
              }), (() => !1))]);
              return {
                create: YY,
                count: (0, Zb.c)(QY),
                maxKeptLightStates: QY || (0, pb.i)() ? 1 : void 0
              }
            },
            write: (bY, lY, HY, vY, qY, BY) => {
              (0, Hv.m)(), eC(YY, (() => {
                YY.rings.worker.writeWorkerRecord(bY, lY, HY, vY, qY, BY) || YY.crash(Fl.x, `a meshing record of kind ${lY} did not fit the worker-in ring`)
              })), QY()
            },
            onWorkerLost: YY => {
              (0, El.reportWorkerLost)(Fl.x, YY, BV)
            },
            onLightFault: (YY, QY) => {
              (0, El.reportLightFault)(YY, QY, BV)
            },
            onStartTimeout: YY => {
              (0, El.reportWorkerStartTimeout)(Fl.x, YY, BV)
            },
            onMemoryStats: (YY, QY) => {
              var bY;
              null === (bY = mV) || void 0 === bY || bY.noteMeshWorker(YY, QY)
            },
            onMemoryGone: YY => {
              var QY;
              null === (QY = mV) || void 0 === QY || QY.meshWorkerGone(YY)
            },
            fail: (QY, bY) => {
              const lY = () => {
                YY.crash(Fl.x, void 0 === bY ? QY : new Error(QY, {
                  cause: bY
                }))
              };
              void 0 !== bY ? jC({
                site: Fl.x,
                error: bY
              }, lY) : lY()
            }
          })
        }(aY, pQ), GZ();
        const ZQ = (0, vq.q)(Bb.clientSideServerUrls.staticUrl, {
            onTableFailed: YY => {
              jC({
                site: El.MODEL_FEED_SITE,
                error: YY
              }, (() => {}), {
                stillWanted: yQ
              })
            },
            packUrl: YY => {
              var QY, bY;
              return null !== (QY = null === (bY = Vf()) || void 0 === bY ? void 0 : bY.modelUrl(YY)) && void 0 !== QY ? QY : null
            }
          }),
          fQ = function(YY, QY, bY) {
            const lY = bY => {
              var lY, HY;
              return null !== (lY = null === (HY = QY()) || void 0 === HY ? void 0 : HY.drawnUrl(bY)) && void 0 !== lY ? lY : YY.url(bY)
            };
            return (0, lq.i)((0, av.n)(lY), bY)
          }(ZQ, (() => dV), Vf),
          CQ = qQ.sessionPace(),
          oQ = new av.h(fQ, (YY => {
            console.warn(`${cB} image ${YY.key.kind}:${YY.key.index}:${YY.key.word} failed`, YY.error)
          }), {
            pace: CQ
          });
        OV = oQ, WV = new Yq(aY, fQ, ((YY, QY) => {
          void 0 === QY ? console.warn(`${cB} ${YY}`) : pf(YY, QY)
        }));
        const FQ = new bq.i(ZQ, function(YY, QY) {
          let lY = !1,
            HY = null,
            vY = null;
          const qY = {
              onUnavailable: (bY, lY) => {
                vY ??= jC({
                  site: El.MODEL_POOL_SITE,
                  error: bY,
                  urls: lY
                }, (() => {
                  (0, El.reportModelPoolFailure)(bY, YY)
                }), {
                  stillWanted: QY
                })
              },
              onWorkerLost: QY => {
                (0, El.reportWorkerLost)(El.MODEL_POOL_SITE, QY, YY)
              },
              onModuleRetry: (QY, bY) => {
                (0, El.reportModelsModuleRetry)(QY, bY, YY)
              }
            },
            BY = bY.e(57).then((() => bY(55820))).then((YY => {
              let {
                pageModelPool: QY
              } = YY;
              if (lY) return null;
              const bY = QY(qY);
              return HY = bY.unlisten, gV = bY.pool, GZ(), bY.pool
            }), (YY => (lY || qY.onUnavailable(YY, void 0), null)));
          return zV = () => {
            var YY;
            lY = !0, null === (YY = HY) || void 0 === YY || YY(), gV = null
          }, (YY, QY) => BY.then((bY => {
            var lY;
            return null !== (lY = null === bY || void 0 === bY ? void 0 : bY.build(YY, QY)) && void 0 !== lY ? lY : (0, fq.o)(YY, "the model workers did not load")
          })).then((YY => null !== vY && (0, fq.f)(YY) ? vY.then((() => YY)) : YY))
        }(MY, yQ), (YY => {
          YY.startup ? (QC(), jC({
            site: El.MODEL_FEED_SITE,
            error: YY.error,
            urls: "" === YY.url ? void 0 : [YY.url]
          }, (() => {
            (0, El.reportModelFailure)(YY, MY)
          }))) : (0, El.reportModelFailure)(YY, MY)
        }), {
          pace: CQ,
          onWritten: (YY, QY) => {
            oQ.glbWritten(YY, QY)
          },
          onTaken: (YY, QY) => {
            oQ.glbTaken(YY, QY)
          },
          onPackFileFailed: (YY, QY) => {
            console.warn(`${cB} the texture pack's model file ${YY} failed: the shipped one loads`, QY)
          }
        });
        dV = FQ;
        const xQ = new Sv.d(aY);
        vV = xQ, xQ.swap((YY => {
          const QY = () => {
            (0, El.reportTerrainTextureFailure)(YY, MY)
          };
          if (Bp) return void QY();
          const bY = () => !Bp,
            lY = null === YY.url ? void 0 : [YY.url];
          jC({
            site: Fl.G,
            error: YY.error,
            urls: lY
          }, QY, {
            stillWanted: bY
          })
        })).then((YY => {
          null !== YY && (YY || aY.isStopped || console.warn(`${cB} the core refused the terrain textures: terrain draws untextured`), sV(aY))
        }));
        const KQ = new Rb(aY, ((YY, QY) => {
          console.warn(`${cB} ${YY}`, ...void 0 === QY ? [] : [QY])
        }));
        KQ.feed(), null !== CY && function(YY, QY, lY, HY, vY, qY) {
          let BY = null,
            yY = null,
            pY = !1;
          const ZY = {
            textures: null,
            stop: () => {
              var YY, QY;
              pY = !0, null === (YY = yY) || void 0 === YY || YY(), null === (QY = BY) || void 0 === QY || QY(), Hq.d.setSettled(null), null !== VV && YZ.clear(VV)
            }
          };
          HV = ZY, yY = Zf().follow((yY => {
            null !== yY && Promise.all([bY.e(285), bY.e(60)]).then((() => bY(55792))).then((bY => {
              let {
                PackTextures: fY
              } = bY;
              if (pY || YY.isStopped) return;
              const CY = new fY({
                feed: yY,
                terrain: QY,
                backend: lY,
                stopped: () => YY.isStopped,
                landed: () => {
                  sV(YY)
                },
                packSwapped: () => {
                  (0, lq.f)(HY), qY.feed((() => async function(YY) {
                    const QY = null === YY ? null : await YY.averageColours;
                    return null === QY ? Sb() : Tb(QY)
                  }(CY.assets))), (0, Qq.m)(CY.files()), vY.refresh().then((YY => {
                    null !== YY && console.info(`${cB} texture pack models: ${YY.resent} of ${YY.delivered} files written again, ${YY.refetched} refetched`)
                  }))
                },
                settled: (YY, QY, bY) => {
                  var lY;
                  (Hq.d.setSettled({
                    state: YY,
                    files: QY
                  }), function(YY, QY, bY) {
                    const lY = null === YY.gameSource && (0, Ul.f)(YY.pack);
                    if (null === QY) return;
                    const HY = (0, tl.e)(QY.error),
                      vY = lY ? "settings" : QY.source;
                    VY.n.Rp(tl.b, {
                      failure: HY,
                      source: vY,
                      pack: Nl(YY)
                    }), (0, El.reportTexturePackKeptOut)(vY, HY, QY.error, bY)
                  }(YY, bY, BV), null === bY) && function(YY) {
                    const QY = VV;
                    null !== QY && YZ.apply(QY, YY).then((QY => {
                      QY && YY && console.info(`${cB} the texture pack's animations are in (${Object.keys(YY).length} files)`)
                    }))
                  }(null === (lY = YY.pack) || void 0 === lY ? void 0 : lY.animations)
                },
                settling: () => {
                  Hq.d.setSettled(null)
                },
                warn: pf,
                maxTextureSize: () => Promise.resolve((0, fl.Xb)(document.createElement("canvas")))
              });
              ZY.textures = CY, BY = CY.start()
            }), (YY => {
              console.warn(`${cB} the texture pack's terrain didn't load: the built atlas stays`, YY)
            }))
          }))
        }(aY, xQ, CY, oQ, FQ, KQ);
        const eQ = () => {
            aY.setTextureLayers("")
          },
          LQ = YY => {
            (qb ??= bY.e(75).then((() => bY(55825))).then((YY => {
              let {
                TEXTURE_NAMES: QY
              } = YY;
              return QY
            }), (YY => {
              throw qb = null, YY
            })), qb).then((YY => {
              aY.setTextureLayers(YY) || aY.isStopped || (console.warn(`${cB} the core refused the texture names: textured Boxes draw textureNotFound`), eQ())
            }), (QY => {
              if (aY.isStopped) return;
              const [bY, ...lY] = YY;
              void 0 === bY ? jC({
                site: El.TEXTURE_NAMES_SITE,
                error: QY
              }, (() => {
                console.warn(`${cB} the texture names didn't load, so textured Boxes draw textureNotFound`, QY), eQ()
              }), {
                stillWanted: yQ
              }) : setTimeout((() => {
                LQ(lY)
              }), bY)
            }))
          };
        if (LQ(nB), null !== CY && !await async function(YY, QY, bY, lY, HY, vY) {
            var qY;
            const BY = (0, fl.jb)(bY);
            if (null === BY) return YY.crash(wB, new Error(`this ${lY} build has no openRenderer`)), !1;
            let VY;
            Iy = BY;
            try {
              var yY, pY, ZY, fY;
              const qY = null !== (yY = null === (pY = YV) || void 0 === pY ? void 0 : pY.pagePreviews()) && void 0 !== yY ? yY : null,
                CY = null !== (ZY = null === (fY = YV) || void 0 === fY ? void 0 : fY.previewModule(bY)) && void 0 !== ZY ? ZY : null;
              if (null === qY || null === CY) {
                null === qY || void 0 === qY || qY.endSession(!1), VY = (0, Eb.g)().sampleCount, await (0, fl.g)(QY, BY, vY, qf, VY, await HY), Fb.d.noteOpened();
                const YY = (0, fl.z)(bY);
                null === YY && console.warn(`${cB} this ${lY} build has no image registry: sky and model images won't show`), (0, Rv.c)(YY)
              } else {
                (0, Pq.h)() && await (0, GQ.j)();
                const bY = (0, Pq.P)();
                if (null !== bY) {
                  const QY = (0, ol.l)(BY),
                    lY = `${bY.why}${void 0===QY?"":` (${QY.message})`}`;
                  return YY.crash(El.RENDER_RELOAD_SITE, bY.webgpu ? new Error(lY) : new El.GraphicsLostError(lY)), !1
                }
                VY = await qY.bindSession(CY, QY, (async YY => (0, fl.O)(BY, wB, vY, YY, qf, await HY)))
              }
            } catch (UQ) {
              return function(YY) {
                if (!wp || !(0, Cl.i)(YY) || (0, Pq.h)()) return !1;
                if (!(0, SQ.l)()) return SQ.t && (YY.message += bf), !1;
                return (0, SQ.z)(), (0, El.reportGlOpenReload)(YY.message), lf(), Hf(`the renderer couldn't open (${YY.message})`), !0
              }(UQ) || YY.crash(wB, UQ), !1
            }(function(YY, QY) {
              const bY = YY,
                {
                  requestCapture: lY,
                  takeCapture: HY
                } = bY;
              if ("function" !== typeof lY || "function" !== typeof HY) return;
              const vY = {
                request() {
                  lY.call(bY, QY)
                },
                take() {
                  var YY;
                  return null !== (YY = HY.call(bY)) && void 0 !== YY ? YY : null
                }
              };
              window[Eq] = vY
            })(QY, VY), Sy = VY, Ey = !0;
            const CY = performance.now();
            return Ny.boundAtMs = null !== (qY = (0, Pq.T)()) && void 0 !== qY ? qY : CY, Ny.indirectHangs = (0, Pq.I)(), Ny.restoresSkipped = (0, Pq.W)(), console.info(`${cB} ${lY} renderer bound at ${Math.round(CY)} ms`), !YY.isStopped
          }(aY, sY, NY, CY, xY, DY)) return null;
        null !== CY && null !== GY && (Yp = new IH(GY, DY !== eY, {
          runMid: YY => Wp || kV ? Jb.Pb.Refused : aY.renderMid(YY),
          midRefusal: YY => Wp || kV ? aV : aY.midRefusal(YY),
          inGame: () => dp && Tf() && Df()
        }));
        if (null !== CY) {
          var mQ, PQ, rQ;
          (0, XQ.q)(CY);
          const YY = function(YY, QY, bY) {
            return {
              canvas: QY,
              maxTextureSize: Gq,
              FZ: bY,
              resize: (YY, QY, bY) => {
                (0, BH.q)(Jb.lb.Resize, 0, YY / bY, QY / bY, (0, BH.f)(bY))
              },
              restoreSize: () => {
                const QY = (0, Eb.p)(YY);
                null !== QY && (0, BH.q)(Jb.lb.Resize, 0, QY.cssWidth, QY.cssHeight, (0, BH.f)(QY.renderScale))
              },
              onFrameDrawn: YY => (Aq.add(YY), () => {
                Aq.delete(YY)
              })
            }
          }(eY, DY, (() => !aY.isStopped && Tf()));
          Uy = YY, bY.e(267).then((() => bY(38071))).then((QY => {
            let {
              devTools: bY
            } = QY;
            aY.isStopped || bY.setHost(mq(YY))
          }), (YY => {
            console.warn(`${cB} the developer tools didn't load: no captures this session`, YY)
          }));
          const QY = "webgpu" === CY && null !== (mQ = null === ZY || void 0 === ZY || null === (PQ = ZY.adapter) || void 0 === PQ ? void 0 : PQ.vendor) && void 0 !== mQ ? mQ : null;
          Jy = {
            backend: CY,
            canvas: DY,
            element: eY,
            fallbackReason: null !== (rQ = null === ZY || void 0 === ZY ? void 0 : ZY.reason) && void 0 !== rQ ? rQ : null,
            adapterVendor: QY
          }, Kf();
          try {
            (0, Hv.v)(CY, DY, QY)
          } catch (UQ) {
            (0, Hv.x)(), console.error(`${cB} the quality steps didn't start`, UQ)
          }
        }
        const {
          storagePullBreaks: jQ,
          splitPassBreaks: cQ
        } = await xY;
        cQ && console.warn(`${cB} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const hQ = function(YY, QY, bY) {
          var lY;
          const HY = null !== (lY = null === YY || void 0 === YY ? void 0 : YY.reason) && void 0 !== lY ? lY : "none";
          return Uq.has(HY) ? {
            messageKey: QY ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === HY && "override" === (null === YY || void 0 === YY ? void 0 : YY.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Nq.has(HY) && !bY ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(ZY, (0, xb.l)(), (0, eb.c)());
        if ((0, cH.p)("webgpuloss")) {
          var wQ, dQ;
          const YY = {
            backend: CY,
            reason: null !== (wQ = null === ZY || void 0 === ZY ? void 0 : ZY.reason) && void 0 !== wQ ? wQ : null,
            source: null !== (dQ = null === ZY || void 0 === ZY ? void 0 : ZY.source) && void 0 !== dQ ? dQ : null,
            storagePullBreaks: jQ,
            noWebGpu: hQ.messageKey
          };
          (0, aq.b)((QY => {
            QY.noteWasmPick(YY)
          }))
        }
        const iQ = "webgpu" === CY;
        if (EV = (0, DQ.g)(iQ ? aY : null, iQ && null !== (qY = null === (BY = YV) || void 0 === BY ? void 0 : BY.pagePreviews().Cf) && void 0 !== qY ? qY : null, hQ, pf), Wp) return null;
        if (lQ.reserveAtJoin((0, nv.g)(null !== RY && void 0 !== RY ? RY : il.k)), aY.isStopped) return null;
        const uQ = function() {
            const YY = (0, Wq.i)();
            return null === YY ? null : new tq(YY)
          }(),
          OQ = YY => {
            var QY, bY;
            if (bV === aY) {
              if (TV = performance.now(), RV = !1, null !== uQ && void 0 !== uQ && uQ.skips(YY, Df())) return Yy++, void requestAnimationFrame(OQ);
              if (null === (QY = Yp) || void 0 === QY || QY.animationFrame(YY), null !== ky) try {
                ky.animationFrame(YY)
              } catch (UQ) {
                Gf(UQ)
              }
              if (function(YY, QY) {
                  return QY && !Wp && !kV && Rf() && Tf() && YY.framePaces(performance.now())
                }(aY, dp)) {
                var lY;
                if (Yy++, Fp.animationFrame(TV, "paced", dp), aY.writePendingInput(), (0, JY.d)(YY, wf), ef(!1, YY), null !== ky) try {
                  ky.framePaced()
                } catch (UQ) {
                  Gf(UQ)
                }
                return null === (lY = Yp) || void 0 === lY || lY.afterAnimationFrame(YY, "paced", TV), void requestAnimationFrame(OQ)
              }
              hf(aY, dp, "budget", !0, "animationFrame") && (Fp.animationFrame(TV, aY.lastFrameKind, dp), (0, Gb.i)(aY.lastFrameKind) && Tf() && (0, JY.d)(YY, wf), ef(dp && mp, YY), jp.frame(aY.lastFrameKind, dp && Tf(), YY), cp.frame(aY.lastFrameKind, dp && Tf()), (0, Gb.d)(aY.lastFrameKind) && xb.I.drew(), VC(aY), lQ.afterFrame(), null === (bY = Yp) || void 0 === bY || bY.afterAnimationFrame(YY, aY.lastFrameKind, TV), requestAnimationFrame(OQ))
            }
          },
          tQ = () => {
            requestAnimationFrame(OQ), aY.warmBeforeJoin((0, rv.b)(null), Fl.q.Home)
          };
        ! function(YY, QY) {
          return function(YY, QY, bY) {
            return "after_answer" === bY && YY && "webgpu" !== QY
          }(YY, QY, Hb.b.wasm_boot_after_matchmake_v1)
        }(wp, CY) ? tQ(): (0, bb.h)(aB).then((() => {
          Wp || aY.isStopped || tQ()
        }));
        0 === sp && function(YY) {
          if (YY.has("inputLog") && (0, Cv.h)((YY => {
              let {
                action: QY,
                down: bY,
                press: lY
              } = YY;
              console.info(`${Fv} input ${QY} ${bY?"down":"up"} press ${lY} at ${performance.now().toFixed(1)}`)
            })), YY.has("inputDump")) {
            const YY = [];
            xv = YY, Object.assign(window, {
              bloxdInputDump: () => YY.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return cV = function(YY) {
          let QY = null;
          const bY = () => {
              null !== QY && (clearInterval(QY), QY = null)
            },
            lY = () => {
              document.hidden ? QY ??= setInterval((() => {
                PC(YY) || bY()
              }), sB) : bY()
            };
          return document.addEventListener("visibilitychange", lY), lY(), () => {
            bY(), document.removeEventListener("visibilitychange", lY)
          }
        }(aY), aY
      })(YY).then((YY => {
        var bY;
        (QY(BV), CV(null !== YY), null !== YY ? (PY = performance.now(), WY("ok"), xp.reach("core_ready", performance.now())) : (OY(), xp.done()), pV(YY), null === YY) ? null === (bY = YV) || void 0 === bY || bY.pagePreviews().endSession(null === (0, IQ.m)()): IV("booted")
      }), (YY => {
        QY(BV), CV(!1), OY(), xp.done(), pV(null), vC({
          site: dB,
          error: YY,
          header: null
        }, BV)
      }))
    }

    function kp() {
      const YY = VV;
      null !== YY && Mp().then((QY => {
        let {
          pageBuiltInAnimationPack: bY
        } = QY;
        bY().provide(YY)
      }), (YY => {
        console.warn(`${cB} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, YY)
      }))
    }
    const YZ = new class {
      constructor(YY) {
        this.deps = YY, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(YY, QY) {
        return this.load(YY, QY, 0)
      }
      async load(YY, QY, bY) {
        var lY;
        const HY = ++this.latest,
          vY = this.deps.compiler;
        if (void 0 === QY || null === QY || "object" !== typeof QY || 0 === Object.keys(QY).length || null === vY) return this.drop(YY), !1;
        if ((null === (lY = this.held) || void 0 === lY ? void 0 : lY.module) === YY && (0, Bl.Cd)(this.held.files, QY)) return !1;
        try {
          const [bY, lY] = await Promise.all([vY(), this.deps.builtIns()]);
          if (HY !== this.latest) return !1;
          const qY = await bY(QY, Zl, {
            builtIns: lY
          });
          if (HY !== this.latest) return !1;
          const BY = this.call(YY, qY);
          if (void 0 === BY) throw new pl("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: YY,
              files: QY
            },
            function(YY) {
              for (let QY = 0; QY + 2 < YY.length; QY += 3) {
                ("error" === YY[QY] ? console.error : console.warn)(`Animation for the texture pack: ${YY[QY+1]}: ${YY[QY+2]}`)
              }
            }(BY), !0
        } catch (BY) {
          var qY;
          if (HY !== this.latest) return !1;
          this.drop(YY), 0 === bY && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", BY);
          const lY = (null !== (qY = this.deps.retryAfterMs) && void 0 !== qY ? qY : yl)[bY];
          return void 0 === lY || BY instanceof pl || (0, Vl.k)(YY) || setTimeout((() => {
            HY === this.latest && this.load(YY, QY, bY + 1)
          }), lY), !1
        }
      }
      call(YY, QY) {
        try {
          return YY.Lk(QY)
        } catch (bY) {
          throw (0, Vl.n)(YY, bY), bY
        }
      }
      clear(YY) {
        this.latest++, this.drop(YY)
      }
      drop(YY) {
        const QY = this.held;
        if (this.held = null, (null === QY || void 0 === QY ? void 0 : QY.module) === YY && !(0, Vl.k)(YY)) try {
          this.call(YY, null)
        } catch {}
      }
    }({
      compiler: ll.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: YY
        } = await Mp();
        return YY().whenSet()
      },
      warn: pf
    });
    async function QZ(YY, QY) {
      let lY = !1;
      await bZ({
        matchmake: async () => {
          const {
            guestJoinTarget: HY,
            guestJoinWithPack: vY
          } = await bY.e(150).then((() => bY(55763)));
          return lY ? HY(YY, QY, Cf()) : (lY = !0, vY(YY, QY, (QY => of(YY, QY)), Cf))
        },
        onFailure: YY => {
          (0, El.showJoinFailure)(YY, BV)
        },
        rejoin: mZ,
        invalidateTrafficCode: PZ
      })
    }
    async function bZ(YY) {
      var QY;
      let {
        matchmake: bY,
        onFailure: HY,
        rejoin: vY,
        invalidateTrafficCode: qY,
        pageReady: BY,
        signal: VY
      } = YY;
      const yY = () => !0 === (null === VY || void 0 === VY ? void 0 : VY.aborted);
      let pY;
      null === (QY = Ip) || void 0 === QY || QY.cancel();
      const ZY = Hq.d.rejoinHold();
      Cy = null, Uf(), (0, Tl.g)();
      const fY = (0, Ml.mb)("wasm", oC);
      let CY = !1,
        oY = performance.now();
      try {
        if (!await oV) return {
          kind: "stopped"
        };
        if (yY()) return {
          kind: "iQ"
        };
        ap().catch((() => {}));
        let YY = await bY();
        var xY, KY;
        if (oY = performance.now(), !yY()) CC(null !== (xY = null === (KY = YY.target.session) || void 0 === KY ? void 0 : KY.gameNameWithVariation) && void 0 !== xY ? xY : null);
        const QY = () => performance.now() - YY.matchedAt <= YY.freshMs,
          lY = HZ(YY.target).catch((() => {}));
        if (QY() && !yY() && (pY = new uv(YY.target, {
            signal: VY
          })), yY()) {
          if (Np) return {
            kind: "iQ"
          }
        } else HC();
        const HY = performance.now();
        let qY = () => {};
        yY() || (qY = function(YY, QY) {
          EY(), YY || hY || null !== cY && "ok" !== cY || (hY = !0, (0, FY.H)("wasm_boot_wait", performance.now(), `${jY}:${QY()}:${(0,DY.m)()}`)), gY++;
          let bY = !1;
          return () => {
            bY || (bY = !0, gY--)
          }
        }(yV, sQ.k), null === VY || void 0 === VY || VY.addEventListener("abort", qY, {
          once: !0
        }));
        const ZY = await fV;
        if (qY(), null === VY || void 0 === VY || VY.removeEventListener("abort", qY), null === ZY) return {
          kind: "stopped"
        };
        var eY;
        if (function(YY) {
            var QY, bY;
            if (GY.b.markGameEngineConstructed(), rY) return;
            rY = !0;
            const lY = Math.max(YY, null !== (QY = LY) && void 0 !== QY ? QY : YY);
            (0, AY.e)("ready", Math.max(0, (null !== (bY = mY) && void 0 !== bY ? bY : lY) - lY) / 1e3)
          }(HY), yY() || (null !== mY && null !== PY ? (0, FY.H)("wasm_core_ready", PY) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), YY.target.session && AV(YY.target.session.gameNameWithVariation)), await lY, !QY() && !yY()) null === (eY = pY) || void 0 === eY || eY.rematched(), YY = await bY(), oY = performance.now();
        if (yY()) return {
          kind: "iQ"
        };
        const fY = await async function(YY) {
          var QY, bY, lY;
          let {
            signal: HY,
            rejoin: vY = null,
            early: qY,
            pageReady: BY
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== HY && void 0 !== HY && HY.aborted) throw new DOMException("the join was left", "AbortError");
          const VY = (yY = cy, pY = performance.now(), null !== yY && pY - yY < Lv);
          var yY, pY;
          cy = null;
          const ZY = new AbortController,
            fY = null !== (QY = null === (bY = YY.session) || void 0 === bY ? void 0 : bY.gameNameWithVariation) && void 0 !== QY ? QY : null;
          CC(fY), VZ({
            controller: ZY,
            game: fY
          }), hy = null, null === (lY = zy) || void 0 === lY || lY.abort(), zy = null, uy = !1, Oy = null, Wy.clear();
          const CY = () => {
            (0, Vb.g)(ZY, (0, Vb.e)(HY))
          };
          null === HY || void 0 === HY || HY.addEventListener("abort", CY, {
            once: !0
          }), HC();
          try {
            var oY, xY, KY, eY, DY, GY, AY;
            const QY = await fV;
            if (null === QY || QY.isStopped || Wp) throw new Error("no core is running to join a game with");
            if (QY.warmBeforeJoin((0, rv.b)(null !== (oY = null === (xY = YY.session) || void 0 === xY ? void 0 : xY.gameNameWithVariation) && void 0 !== oY ? oY : null), Fl.q.Play), YY.session && null !== EV) {
              const QY = await qZ(EV.join(YY.session.gameNameWithVariation), ZY.signal);
              if ((0, cH.p)("webgpuloss")) {
                const bY = YY.session.gameNameWithVariation,
                  lY = EV.couldntRunInJoinedGame();
                (0, aq.b)((YY => YY.noteWasmJoin(bY, QY, lY)))
              }
              if (null !== QY) throw new DQ.c(QY)
            } else null !== EV && await qZ(EV.joinWithoutGame(), ZY.signal);
            const [, , , {
              joinRoom: bY
            }] = await qZ((0, lb.e)(Promise.all([(0, kY.j)(QY), HZ(YY), null === BY || void 0 === BY ? void 0 : BY(), ap()]), ZY.signal), ZY.signal), lY = YY.session, HY = lY ? {
              ...cZ,
              attachSocket: QY => {
                const bY = uZ(QY, YY.endpoint);
                var HY;
                null !== bY && (xy = {
                  conn: bY,
                  info: lY
                }, null === (HY = Ky) || void 0 === HY || HY(lY.playerDbId));
                return bY
              }
            } : cZ, yY = (0, lb.g)(ZY.signal), pY = {
              ...HY,
              attachSocket: YY => (yY(), HY.attachSocket(YY))
            }, fY = await bY(pY, YY, {
              signal: ZY.signal,
              early: qY
            }).finally(yY).catch((YY => {
              throw function(YY) {
                if (!(YY instanceof pQ.c)) return YY;
                if ("roomError" === YY.stage && null !== Oy) return lZ(new pQ.c(YY.message, YY.stage, YY.code, Oy), YY);
                const QY = "closed" === YY.stage && null !== wy ? Wy.get(wy.conn) : void 0;
                return void 0 === QY ? YY : lZ(new pQ.c(YY.message, YY.stage, QY.code, null, YY.socketOpened), YY)
              }(YY)
            }));
            if (fy !== ZY) throw fY.leave(), new DOMException("the join was left", "AbortError");
            oZ(fY), Zq().join(), null === (KY = LV) || void 0 === KY || KY.newGame();
            const CY = function(YY, QY) {
              var bY, lY;
              const {
                session: HY
              } = YY, vY = void 0 === HY ? YY.joinOptions.lobbyName : HY.lobbyName;
              return {
                endpoint: YY.endpoint,
                game: null !== (bY = null === HY || void 0 === HY ? void 0 : HY.gameNameWithVariation) && void 0 !== bY ? bY : YY.roomName,
                lobby: String(null !== vY && void 0 !== vY ? vY : null),
                sessionId: QY,
                postCookies: null !== (lY = YY.postCookies) && void 0 !== lY ? lY : null
              }
            }(YY, fY.seat.sessionId);
            Zy.set(fY, CY), gv(CY);
            const LY = performance.now(),
              mY = {
                conn: fY.conn,
                rejoin: vY,
                game: null !== (eY = null === (DY = YY.session) || void 0 === DY ? void 0 : DY.gameNameWithVariation) && void 0 !== eY ? eY : "",
                joinedAt: LY,
                rejoinedAt: VY ? LY : null,
                overflow: null
              };
            ey = mY,
              function(YY, QY) {
                sZ();
                const bY = {
                  endpoint: QY,
                  roomId: YY.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new dl({
                    reconnect: (YY, QY, lY) => async function(YY, QY, bY, lY) {
                      const {
                        roomId: HY,
                        roomToken: vY
                      } = MZ(YY, QY), qY = bV;
                      if (null === qY || qY.isStopped || Wp) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: BY
                      } = await qZ(ap(), bY), VY = {
                        ...cZ,
                        attachSocket: QY => Dy !== YY || 0 === YY.heldConn ? (QY.close(), null) : uZ(QY, YY.endpoint, !0)
                      };
                      return BY(VY, YY.endpoint, HY, vY, {
                        signal: bY,
                        onAttached: lY
                      })
                    }(bY, YY, QY, lY),
                    releaseSeat: YY => {
                      !async function(YY, QY) {
                        const {
                          roomId: bY,
                          roomToken: lY
                        } = MZ(YY, QY);
                        try {
                          const {
                            leaveHeldSeat: QY
                          } = await ap();
                          await QY(YY.endpoint, bY, lY)
                        } catch (HY) {
                          console.warn(`${cB} the held seat of a game left while it reconnected couldn't be released`, HY)
                        }
                      }(bY, YY)
                    },
                    isLive: () => Dy === bY && null !== ey && !Wp,
                    pN: YY => {
                      jy = YY, IZ()
                    },
                    onReconnected: YY => {
                      ! function(YY) {
                        const QY = py;
                        if (null !== QY && QY !== YY) {
                          const bY = Zy.get(QY);
                          void 0 !== bY && Zy.set(YY, bY), Gp === QY && (Gp = YY),
                            function(YY, QY) {
                              ib === YY && (ib = QY)
                            }(QY, YY), QY.detach()
                        }
                        oZ(YY)
                      }(YY)
                    },
                    onGaveUp: (YY, QY) => {
                      ! function(YY, QY, bY) {
                        var lY, HY;
                        console.warn(`${cB} gave up reconnecting (${bY.reason}, ${bY.attempts} attempts)`, bY.lastError), (0, El.reportReconnectGaveUp)(bY, BV);
                        const vY = null !== (lY = null === (HY = ey) || void 0 === HY ? void 0 : HY.rejoin) && void 0 !== lY ? lY : null;
                        nZ(YY, "gaveUp"), xZ();
                        const qY = {
                          code: YY.dropCode,
                          name: null,
                          reason: EB,
                          canReconnect: !QY,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        jZ(qY, QY ? null : vY, !1, {
                          reasonKey: UB,
                          canPlayAgain: QY
                        })
                      }(bY, YY, QY)
                    }
                  })
                };
                Dy = bY, null !== Gy && Gy.conn === YY.conn && bY.resume.onInitialInfo(Gy)
              }(fY, YY.endpoint), performance.mark(iq.h), null === (GY = bp) || void 0 === GY || GY.joined(), null === (AY = lp) || void 0 === AY || AY.joined(), (0, FY.H)("wasm_joined", LY), xp.reach("joined", LY), QY.warmBeforeJoin(new Uint32Array, Fl.q.Joined), setTimeout((() => {
                py === fY && (0, FY.v)()
              }), 0), kp(), console.info(`${cB} joined ${YY.roomName} as ${fY.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const PY = hy;
            hy = null, null !== PY && DZ(mY, PY.mask, PY.frames);
            const rY = Wy.get(fY.conn);
            return Wy.clear(), void 0 !== rY && (oZ(null), rZ(fY.conn, rY.code, rY.reason)), fY
          } finally {
            var LY;
            null === HY || void 0 === HY || HY.removeEventListener("abort", CY), fy === ZY && CZ(py, null), (null === (LY = wy) || void 0 === LY ? void 0 : LY.join) === ZY && (wy = null)
          }
        }(YY.target, {
          signal: VY,
          rejoin: vY(YY.target),
          early: pY,
          pageReady: BY
        });
        return CY = !0, {
          kind: "joined",
          game: fY
        }
      } catch (dY) {
        if (dY instanceof DOMException && "AbortError" === dY.name || yY()) return {
          kind: "iQ"
        };
        if (Wp) return {
          kind: "stopped"
        };
        if (uy && (uy = !1, await qY().catch((YY => {
            console.warn(`${cB} the cached traffic code could not be dropped`, YY)
          }))), !Np && null === await fV) return {
          kind: "stopped"
        };
        if (dY instanceof DQ.c) return HY(dY, performance.now() - oY), {
          kind: "failed",
          error: dY,
          reloading: !1
        };
        const YY = dY instanceof pQ.c && dY.code === lY.e.outdatedVersion.code,
          QY = () => null === py,
          bY = await jC({
            site: El.JOIN_SITE,
            error: dY,
            outdated: YY
          }, (() => {
            HY(dY, performance.now() - oY)
          }), {
            stillWanted: QY
          });
        return {
          kind: "failed",
          error: dY,
          reloading: bY
        }
      } finally {
        var wY;
        CY || fY.end(), Hq.d.releaseHold(ZY);
        const YY = null === (wY = pY) || void 0 === wY ? void 0 : wY.release();
        YY && (0, El.reportUnusedSeat)(YY, BV)
      }
    }

    function lZ(YY, QY) {
      return YY.stack = QY.stack, YY
    }

    function HZ(YY) {
      return YY.session ? GV.forJoin(YY.session.gameNameWithVariation) : Promise.resolve()
    }

    function vZ(YY, QY) {
      GV.ahead(YY, QY)
    }

    function qZ(YY, QY) {
      return (0, Vb.p)(QY), new Promise(((bY, lY) => {
        const HY = () => {
          lY((0, Vb.e)(QY))
        };
        QY.addEventListener("abort", HY, {
          once: !0
        }), YY.then((YY => {
          QY.removeEventListener("abort", HY), bY(YY)
        }), (YY => {
          QY.removeEventListener("abort", HY), lY(YY)
        }))
      }))
    }

    function BZ() {
      VZ(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function VZ(YY) {
      var QY, bY, lY;
      let HY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var vY;
      (zf(null === YY ? "left" : "replaced"), null === YY && xp.done(), null === (QY = lp) || void 0 === QY || QY.left(), function() {
        const YY = Dy;
        null !== YY && nZ(YY, "left")
      }(), null === xV || xV.left) || (xV.left = !0, null === (vY = (0, kY.i)()) || void 0 === vY || vY.socketLeft(), (0, CY.r)({
        websocketUrl: null
      }));
      fy && (0, Vb.g)(fy, new DOMException("the join was left", "AbortError")), xZ(null !== YY), null === (bY = EV) || void 0 === bY || bY.leave();
      const qY = py;
      null !== YY && Hq.d.setGame(YY.game), CZ(null, null !== (lY = null === YY || void 0 === YY ? void 0 : YY.controller) && void 0 !== lY ? lY : null), Zq().leave(HY), null === qY || void 0 === qY || qY.leave(), null === YY && (ZZ = !0, fZ()), FZ(0), (0, Qb.g)()
    }

    function yZ() {
      return null !== bV && 0 !== (bV.headerWord(kb.H.LoadSteps) & kb.V.PlayerBound) && Rf() && !jp.isShown()
    }

    function pZ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const QY = performance.now();
      return (0, Al.k)(YY, QY - dy, QY - gy)
    }
    let ZZ = !1;

    function fZ() {
      const YY = bV;
      !ZZ || kV || dp || (ZZ = !1, Wp || null === YY || YY.isStopped || YY.releaseLeftGame())
    }

    function CZ(YY, QY) {
      null !== QY && QY !== fy && (Pp = document.hidden), null === YY ? rp.end() : null === py && rp.join(yZ), py = YY, fy = QY, Ap.joined(YY), null === py && null === fy || (ZZ = !1), null === py && null === fy && Hq.d.setGame(void 0)
    }

    function oZ(YY) {
      CZ(YY, fy)
    }

    function FZ(YY) {
      const QY = bV;
      return null !== XB && !Wp && null !== QY && !QY.isStopped && (!!XB(pQ.e, 0, (0, pQ.w)(YY)) && (ly = !0, 0 === YY || kV || hf(QY, !1, "all"), !0))
    }

    function xZ() {
      var YY, QY;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Ml.g)();
      const bY = null !== (YY = null === (QY = ey) || void 0 === QY ? void 0 : QY.overflow) && void 0 !== YY ? YY : null;
      ey = null, null !== bY && (0, El.reportEventOverflow)(bY, BV)
    }

    function KZ() {
      null !== py || null !== fy ? BZ(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : OZ()
    }

    function eZ(YY, QY) {
      console.warn(`${cB} the event buffer refused records in ${QY} frames (categories ${YY})`), Wp || (null !== ey ? DZ(ey, YY, QY) : null !== fy && function(YY, QY, bY) {
        var lY;
        const HY = function(YY, QY) {
          return null === YY ? "drop" : YY.activated ? "keep" : 0 !== (QY & kb.s.NetSession) ? "fail" : "drop"
        }((null === (lY = wy) || void 0 === lY ? void 0 : lY.join) === YY ? wy : null, QY);
        "keep" === HY ? hy = {
          mask: QY,
          frames: bY
        } : "fail" === HY && (0, Vb.g)(YY, new Error("the join's net session was lost to an event overflow"))
      }(fy, YY, QY))
    }

    function DZ(YY, QY, bY) {
      const lY = YY.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      lY.frames += bY, lY.acks++, lY.mask |= QY;
      const HY = function(YY, QY, bY) {
        if (0 === (YY & kb.s.NetSession)) return "none";
        const lY = null !== QY.rejoinedAt && bY - QY.rejoinedAt < mv;
        return null === QY.rejoin || lY ? "fail" : "rejoin"
      }(QY, YY, performance.now());
      "none" !== HY && queueMicrotask((() => {
        if (ey !== YY) return;
        const QY = "rejoin" === HY && pZ();
        lY.outcome = QY ? "rejoined" : "failed", jZ(function(YY, QY) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: YY,
            automaticallyReconnect: QY,
            requiresRefresh: !1
          }
        }(null !== YY.rejoin, QY), YY.rejoin, QY), BZ(), QY && (cy = performance.now())
      }))
    }

    function GZ() {
      wp && function(YY, QY) {
        let {
          mesh: bY,
          worldgen: lY,
          modelPool: HY
        } = YY;
        "landingPage" === QY ? (null === bY || void 0 === bY || bY.stopWorkers(), null === lY || void 0 === lY || lY.stopWorker(), null === HY || void 0 === HY || HY.stopWorkers()) : ((0, AQ.j)(QY) || "inGame" === QY) && (null === bY || void 0 === bY || bY.restartWorkers(), null === HY || void 0 === HY || HY.startWorkers())
      }({
        mesh: LV,
        worldgen: eV,
        modelPool: gV
      }, AQ.d.get("gameState"))
    }

    function AZ(YY) {
      dp = YY, gp && LZ(gp, YY), fZ()
    }

    function LZ(YY, QY) {
      YY.style.visibility = QY ? "visible" : "hidden"
    }

    function mZ(YY) {
      var QY;
      const bY = YY.roomName,
        lY = null !== (QY = YY.joinOptions.lobbyName) && void 0 !== QY ? QY : null;
      return () => {
        QZ(bY, lY)
      }
    }

    function PZ() {
      return bY.e(150).then((() => bY(55763))).then((YY => {
        let {
          invalidateGuestTrafficCode: QY
        } = YY;
        return QY()
      })).catch((YY => {
        console.warn(`${cB} the cached traffic code could not be dropped`, YY)
      }))
    }

    function rZ(YY, QY, bY) {
      var HY, vY, qY;
      let BY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Wp) return;
      if ((null === (HY = ey) || void 0 === HY ? void 0 : HY.conn) !== YY) return void(null !== fy && Wy.set(YY, {
        code: QY,
        reason: bY
      }));
      zf("lost");
      const VY = (null === (vY = Gp) || void 0 === vY ? void 0 : vY.conn) !== YY,
        {
          rejoin: yY,
          game: pY,
          joinedAt: ZY
        } = ey;
      xZ(), sZ();
      const fY = (0, VQ.i)(QY, (0, jv.e)(YY));
      if (console.info(`${cB} the game's connection closed with code ${QY} (${null!==(qY=fY.name)&&void 0!==qY?qY:"unrecognised"})`), QY === lY.e.gameOrPluginKick.code || BY || (0, El.reportDisconnect)(fY, BV, {
          closeReason: bY,
          sinceJoinedMs: performance.now() - ZY,
          game: pY
        }), fY.requiresRefresh) {
        const YY = "outdatedVersion" === fY.name,
          bY = new Error(`the game's connection closed with code ${QY}`),
          lY = () => null === ey && null === fy;
        return void jC({
          site: El.JOIN_SITE,
          error: bY,
          outdated: YY
        }, (() => {
          lY() && jZ(fY, null, !1)
        }), {
          stillWanted: lY
        })
      }
      const CY = fY.canReconnect ? yY : null,
        oY = null !== CY && (fY.automaticallyReconnect || VY && Pp && "inactivity" === fY.name) && pZ(QY);
      jZ(fY, CY, oY)
    }

    function jZ(YY, QY, bY) {
      var HY;
      let vY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Op) return;
      Hq.d.unwantedLeave(bY && null !== QY && 0 === iy.size), null === (HY = zy) || void 0 === HY || HY.abort();
      const qY = new AbortController;
      zy = qY;
      const BY = null === QY ? null : () => {
        qY.signal.aborted || (qY.abort(), QY())
      };
      if (bY && null !== BY) {
        const QY = YY.code === lY.e.roomOutOfMemory.code;
        dy = performance.now(), QY && (gy = dy);
        const bY = new Wb.d(Al.c, (() => {
          dy = performance.now(), QY && (gy = dy), BY()
        }));
        qY.signal.addEventListener("abort", (() => {
          bY.stop()
        }))
      }
      const VY = {
        code: YY.code,
        name: YY.name,
        reason: YY.reason,
        reasonKey: vY.reasonKey,
        reconnect: BY,
        reconnecting: bY,
        requiresRefresh: YY.requiresRefresh,
        canPlayAgain: vY.canPlayAgain
      };
      if (iy.size > 0)
        for (const lY of [...iy]) try {
          lY(VY)
        } catch (yY) {
          console.error(`${cB} an unwanted-leave listener threw`, yY)
        } else WQ((0, zQ.j)(YY, null !== BY, bY), qY.signal).then((QY => {
          QY && (null !== BY ? BY() : YY.requiresRefresh && (0, GQ.i)())
        }))
    }
    const cZ = {
      attachSocket: YY => uZ(YY),
      onConnection: YY => (ty.add(YY), () => {
        ty.delete(YY)
      }),
      sendRaw: (YY, QY) => {
        const bY = xV;
        return null !== bY && bY.conn === YY && kf(bY, QY)
      },
      leaveRoom: FZ,
      closeSocket: YY => {
        var QY;
        (null === (QY = xV) || void 0 === QY ? void 0 : QY.conn) === YY && OZ()
      },
      flushNet: WZ
    };

    function hZ(YY) {
      var QY;
      let {
        aux: bY,
        payload: lY
      } = YY;
      null === (QY = bV) || void 0 === QY || QY.queueOptions(bY, lY)
    }

    function wZ(YY, QY) {
      hZ(function(YY, QY) {
        return gq = YY ? {
          preventMovement: QY
        } : null, YY ? zq(QY) : {
          aux: Jb.fc.AdEnd,
          payload: dq
        }
      }(YY, QY))
    }

    function dZ(YY) {
      var QY;
      By = YY, null === (QY = bV) || void 0 === QY || QY.setUiPrefs(YY)
    }

    function gZ(YY, QY) {
      qV.setMaster(YY, QY)
    }

    function zZ(YY) {
      var QY;
      Vy = YY, null === (QY = bV) || void 0 === QY || QY.setEnvPrefs(YY)
    }

    function iZ(YY) {
      var QY;
      yy = YY, null === (QY = bV) || void 0 === QY || QY.setLookPrefs(YY)
    }

    function uZ(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(YY.url).origin,
        lY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (YY.readyState === WebSocket.CLOSING || YY.readyState === WebSocket.CLOSED) return console.warn(`${cB} a closing or closed socket can't be attached`), null;
      const HY = bV;
      if (!HY || HY.isStopped) return console.warn(`${cB} no core is running to attach a socket to`), YY.close(), null;
      if (null === (0, kY.i)()) return console.warn(`${cB} the game has not started to attach a socket to`), YY.close(), null;
      if (nV > Jb.y) return console.warn(`${cB} this core has attached all the sockets it can; reload to play on`), YY.close(), null;
      if (ly && !kV && (hf(HY, !1, "all"), HY.isStopped || Wp)) return YY.close(), null;
      OZ();
      const vY = nV++;
      if (!RZ(HY, "open", vY, lY ? Jb.ec.Resume : 0)) return YY.close(), null;
      lY || Yb.c.reset(), wy = null === fy ? null : {
        join: fy,
        conn: vY,
        activated: !1
      }, YY.binaryType = "arraybuffer";
      const qY = new gl((() => {
          ! function(YY, QY) {
            if (xV !== QY || YY.isStopped || null === UZ(QY, WB)) return;
            QY.detach(), xV = null, EZ(YY, QY, WB, "", !0), QY.ws.close()
          }(HY, BY)
        })),
        BY = {
          ws: YY,
          conn: vY,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: lY,
          token: null,
          detach: () => {
            qY.dispose(), YY.removeEventListener("message", VY), YY.removeEventListener("open", yY), YY.removeEventListener("close", pY)
          }
        },
        VY = YY => {
          if (YY.data instanceof ArrayBuffer) {
            var QY;
            const bY = new Uint8Array(YY.data);
            qY.heard(), BY.token = null !== (QY = (0, zl.e)(bY)) && void 0 !== QY ? QY : BY.token,
              function(YY, QY, bY) {
                eC(YY, (() => {
                  YY.rings.net.writeFrame(QY, bY) || YY.crash(Fl.A, `a socket frame of ${bY.byteLength} bytes did not fit the net-in ring`)
                }));
                const lY = YY.rings.net.cursor >= OB;
                !mC() && (lY || YY.netWrittenSinceFrame >= uB) && hf(YY, !1, document.hidden ? "all" : "budget");
                rC(YY)
              }(HY, vY, bY)
          }
        },
        yY = () => {
          lY || (0, FY.H)("wasm_socket_open", performance.now());
          for (const QY of BY.pending.splice(0)) YY.send(QY);
          BY.pendingBytes = 0
        },
        pY = YY => {
          if (xV === BY && HY.rings.net.cursor > 0 && hf(HY, !1, "all"), xV === BY) {
            if (BY.detach(), xV = null, EZ(HY, BY, YY.code, YY.reason) || tZ(HY, BY)) return;
            RZ(HY, "close", vY), NZ(vY, BY.left), rZ(vY, YY.code, YY.reason)
          }
        };
      return YY.addEventListener("message", VY), YY.addEventListener("open", yY), YY.addEventListener("close", pY), xV = BY, null === (QY = (0, kY.i)()) || void 0 === QY || QY.socketAttached(vY), (0, CY.r)({
        websocketUrl: bY
      }), vY
    }

    function OZ() {
      const YY = xV;
      if (!YY) return;
      const QY = bV,
        bY = YY.resume;
      bY && (WZ(), xV !== YY) || (xV = null, YY.detach(), YY.ws.close(), null !== QY && (tZ(QY, YY) || bY && EZ(QY, YY, tB)) || (null !== QY && RZ(QY, "close", YY.conn), NZ(YY.conn, YY.left)))
    }

    function WZ() {
      const YY = bV;
      null !== YY && !YY.isStopped && !Wp && !kV && YY.rings.net.cursor > 0 && hf(YY, !1, "all")
    }

    function tZ(YY, QY) {
      var bY;
      if (!QY.resume) return !1;
      const lY = Dy;
      return null !== lY && null !== QY.token && "" !== QY.token && (lY.pendingHold = {
        conn: QY.conn,
        token: `${lY.roomId}:${QY.token}`
      }), RZ(YY, "close", QY.conn), null === (bY = (0, kY.i)()) || void 0 === bY || bY.socketDetached(QY.conn), !0
    }

    function EZ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const vY = UZ(QY, bY);
      if (null === vY) return !1;
      const {
        held: qY,
        token: BY,
        game: VY,
        joinedAt: yY
      } = vY;
      if (!RZ(YY, "close", QY.conn, Jb.A.Held)) return !0;
      console.warn(`${cB} the game's connection ${HY?"went silent":`dropped with code ${bY}`}, holding it`);
      const pY = {
        closeReason: lY,
        sinceJoinedMs: performance.now() - yY,
        game: VY
      };
      return (0, El.reportDisconnect)((0, VQ.i)(bY), BV, pY, HY ? "silent" : void 0), qY.heldConn = QY.conn, qY.dropCode = bY, qY.pendingHold = {
        conn: QY.conn,
        token: `${qY.roomId}:${BY}`
      }, kV || hf(YY, !1, "all"), !0
    }

    function UZ(YY, QY) {
      const bY = Dy,
        HY = ey,
        vY = YY.token;
      return null === bY || null === HY || Wp || YY.left || HY.conn !== YY.conn || null === vY || "" === vY ? null : (0, lY.g)(QY) && bY.resume.canHoldSeat() ? {
        held: bY,
        token: vY,
        game: HY.game,
        joinedAt: HY.joinedAt
      } : null
    }

    function NZ(YY, QY) {
      var bY;
      null === (bY = (0, kY.i)()) || void 0 === bY || bY.closeGame(YY), (0, wq.d)().close(YY), QY || (0, CY.r)({
        websocketUrl: null
      })
    }

    function IZ() {
      const YY = jy;
      if (null === YY) return;
      const QY = (0, kY.i)();
      Wp || null === QY || QY.pN(YY) ? jy = null : performance.now() - Hy.pause >= IB && (Hy.pause = performance.now(), console.warn(`${cB} the cmd ring had no room for SetPaused(${YY}): written before the next frame`))
    }

    function sZ() {
      const YY = Dy;
      Dy = null, null === YY || void 0 === YY || YY.resume.dispose()
    }

    function nZ(YY, QY) {
      var bY, lY;
      const {
        heldConn: HY
      } = YY, vY = YY.resume.resumingConn;
      YY.heldConn = 0, YY.pendingHold = null, Dy === YY && (Dy = null), "left" === QY ? YY.resume.leave() : YY.resume.dispose(), 0 === ry || (null === (bY = xV) || void 0 === bY ? void 0 : bY.conn) !== ry || "left" === QY && (null === (lY = py) || void 0 === lY ? void 0 : lY.conn) === ry || TZ(ry), "gaveUp" === QY && 0 !== vY && TZ(vY), 0 !== HY && "refused" !== QY && (console.info(`${cB} the game held through its drop ${"left"===QY?"was left":"is given up"}`), null === bV || bV.isStopped || RZ(bV, "close", HY), NZ(HY, !1))
    }

    function MZ(YY, QY) {
      const bY = QY.indexOf(":");
      return {
        roomId: bY < 0 ? YY.roomId : QY.slice(0, bY),
        roomToken: QY.slice(bY + 1)
      }
    }

    function aZ(YY) {
      (0, eY.logClientMeasurement)("join_preload", YY, {
        client: "wasm"
      })
    }

    function XZ(YY) {
      var QY;
      Gy = YY;
      const bY = YY.replayOffer && Py !== YY.conn;
      my = bY ? YY.conn : 0, Ay = bY || Ly.has(YY.conn) ? 0 : YY.conn, UY.admitted(), YY.conn === ry && (ry = 0);
      const lY = Dy;
      null !== lY && (null === (QY = ey) || void 0 === QY ? void 0 : QY.conn) === YY.conn && lY.resume.onInitialInfo(YY)
    }

    function TZ(YY) {
      var QY;
      const bY = xV;
      (null === bY || void 0 === bY ? void 0 : bY.conn) === YY && (bY.left = !0, null === (QY = (0, kY.i)()) || void 0 === QY || QY.socketLeft(), (0, CY.r)({
        websocketUrl: null
      }), FZ(YY) ? setTimeout((() => {
        xV === bY && OZ()
      }), pQ.d) : OZ())
    }

    function RZ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        HY = !1;
      return eC(YY, (() => {
        const {
          net: vY
        } = YY.rings;
        HY = "open" === QY ? vY.writeOpen(bY, lY) : vY.writeClose(bY, lY), HY || YY.crash(Fl.A, `a socket ${QY} did not fit the net-in ring`)
      })), HY
    }

    function SZ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const HY = "noContext" === QY ? "noContext" : "blockedAfterLoss" === QY ? "graphicsLost" : YY;
      (0, El.showUnsupported)(HY, "unsupported", bY, {
        ...lY,
        decline: QY
      })
    }
    const JZ = 1500;

    function kZ(YY) {
      return (0, fl.D)(YY) && (0, fl.F)(YY)
    }
    const Yf = "wasmNoContextWaited";

    function Qf(YY, QY) {
      const bY = (0, fl.F)(YY),
        lY = bY ? (0, fl.Tb)() : "",
        HY = QY || (0, fl.Cb)(lY) ? "blockedAfterLoss" : bY ? "noContext" : "unsupported",
        vY = `No WebGPU or WebGL2, and WebGL1 lacks ${YY.missing.join(", ")}`;
      return {
        decline: HY,
        detail: "" === lY ? vY : `${vY}; ${lY}`,
        details: {
          missing: YY.missing.join(",")
        },
        retries: "unsupported" !== HY && wp
      }
    }
    const bf = "; again after a reload";

    function lf() {
      try {
        QC()
      } catch (YY) {
        console.warn(`${cB} stopping before the reload threw`, YY)
      }
    }

    function Hf(YY) {
      console.warn(`${cB} ${YY}: reloading once more onto the wasm client`), (0, Pq.w)(), (0, El.flushCrashReports)(GQ.b).then(GQ.i, GQ.i)
    }

    function vf() {
      return wp && "address" !== SQ.p.reason
    }

    function qf(YY, QY, bY, lY) {
      return ny(YY, QY, bY, lY)
    }

    function Bf() {
      null === Xy || null === bV || bV.isStopped || Wp || null !== iV || null === XB || (iV = Xy(XB, pf, Zf().follow))
    }

    function Vf() {
      var YY, QY, bY;
      return null !== (YY = null === (QY = HV) || void 0 === QY || null === (bY = QY.textures) || void 0 === bY ? void 0 : bY.files()) && void 0 !== YY ? YY : null
    }

    function yf(YY) {
      Zf().follow((QY => {
        null !== QY && Promise.all([Promise.all([bY.e(285), bY.e(60)]).then((() => bY(55804))), (0, Pq.X)()]).then((YY => {
          let [{
            followPagePackFiles: bY
          }, lY] = YY;
          const HY = null === lY || (0, fl.D)(lY) ? "webgl" : lY.backend;
          bY(QY, lq.d, HY, (YY => {
            lq.d.setPageFiles(YY)
          }), pf)
        }), (QY => {
          console.warn(`${cB} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, QY), YY()
        }))
      }))
    }

    function pf(YY, QY) {
      console.warn(`${cB} ${YY}`, QY)
    }

    function Zf() {
      return lV ??= new sq({
        load: YY => Promise.all([bY.e(285), bY.e(76)]).then((() => bY(55806))).then((QY => {
          let {
            startPageTexturePackFeed: bY
          } = QY;
          return bY(pf, YY)
        })),
        store: nY.h,
        HZ: YY => {
          fV.then((() => {
            (0, El.reportTexturePackFeedLoadFailure)(YY, BV)
          }))
        }
      }), lV
    }
    const ff = YY => Zf().follow(YY);

    function Cf() {
      return Zf().loaded()
    }
    const of = function(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
        HY = 0;
      return async function(vY, qY) {
        let BY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        const VY = ++HY,
          yY = lY() + QY,
          pY = await
        function(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
          return new Promise((lY => {
            const HY = setTimeout((() => {
              lY(null), YY.then((YY => {
                null !== YY && (YY.joinedWithout(), bY(YY))
              }))
            }), QY);
            YY.then((YY => {
              clearTimeout(HY), lY(YY)
            }))
          }))
        }(YY(vY), QY, (YY => {
          VY === HY && BY() && qY(YY, lY() + QY).catch((YY => {
            bY("the texture pack step after the join failed", YY)
          }))
        }));
        return null === pY ? null : qY(pY, yY)
      }
    }((YY => (0, UQ.m)(YY) ? Zf().request() : Zf().forJoin()), Iq.b, pf), Ff = function(YY, QY) {
      let bY = !1;
      return {
        setGamePackConfirm: YY => {
          bY = null !== YY, QY(YY)
        },
        packStep: (QY, lY, HY) => YY(QY, lY, (() => bY && HY()))
      }
    }(of, (YY => {
      Zf().setGamePackConfirm(YY)
    }));

    function xf(YY) {
      Ff.setGamePackConfirm(YY)
    }

    function Kf() {
      if (Wp || null !== ky || null === Ty || null === Jy) return;
      const {
        backend: YY,
        canvas: QY,
        fallbackReason: bY,
        adapterVendor: lY
      } = Jy, HY = Ty;
      Ty = null;
      try {
        ky = HY({
          backend: YY,
          canvas: QY,
          fallbackReason: bY,
          adapterVendor: lY,
          joinedGame: () => Wp ? null : py,
          canSend: () => !Wp && null !== py && py.conn === Ay,
          inGame: Df,
          shaderPackReach: () => {
            var YY, QY;
            return null !== (YY = null === (QY = EV) || void 0 === QY ? void 0 : QY.reachInJoinedGame()) && void 0 !== YY ? YY : null
          },
          shaderPackImpl: () => {
            var YY, QY;
            return null !== (YY = null === (QY = EV) || void 0 === QY ? void 0 : QY.implInJoinedGame()) && void 0 !== YY ? YY : null
          },
          shaderPackSpotFrames: () => {
            var YY, QY;
            return null !== (YY = null === (QY = bV) || void 0 === QY ? void 0 : QY.shaderPackSpotFrames()) && void 0 !== YY ? YY : null
          },
          wW: () => uV,
          msaa: () => Sy > 1,
          writeCmd: (YY, QY, bY) => null !== XB && XB(YY, QY, bY),
          takeFailedMeshJobs: () => {
            var YY, QY;
            return null !== (YY = null === (QY = LV) || void 0 === QY ? void 0 : QY.takeFailedMeshJobs()) && void 0 !== YY ? YY : 0
          },
          readLoadCounts: YY => {
            var QY, bY;
            return null !== (QY = null === (bY = bV) || void 0 === bY ? void 0 : bY.readLoadCounts(YY)) && void 0 !== QY && QY
          },
          mainStalled: (YY, QY, bY, lY) => {
            (0, El.reportMainStall)(YY, QY, bY, lY, BV)
          },
          jU: YY => {
            var QY, bY, lY;
            return null !== (QY = null === (bY = Iy) || void 0 === bY || null === (lY = bY.jU) || void 0 === lY ? void 0 : lY.call(bY, YY)) && void 0 !== QY ? QY : -1
          }
        })
      } catch (vY) {
        console.error(`${cB} the frame telemetry didn't start`, vY)
      }
    }

    function ef(YY, QY) {
      try {
        var bY, lY, HY;
        const vY = Ey && null !== (bY = null === (lY = bV) || void 0 === lY || null === (HY = lY.lastHeader) || void 0 === HY ? void 0 : HY.renderPending) && void 0 !== bY ? bY : 0;
        (0, Hv.i)(QY, YY, Df() && !(null !== gq), vY)
      } catch (vY) {
        (0, Hv.x)(), console.error(`${cB} the quality steps stopped`, vY)
      }
    }

    function Df() {
      return null !== py && Gp === py && !Wp
    }

    function Gf(YY) {
      const QY = ky;
      ky = null;
      try {
        null === QY || void 0 === QY || QY.stop()
      } catch {}
      console.error(`${cB} the frame telemetry threw: it stops`, YY)
    }

    function Af(YY) {
      var QY, bY, lY, HY;
      if ((0, wq.d)().fire(YY), "message" === YY.type) {
        if (Qy++, YY.vB === Jb.Qc.ERROR && null !== fy) {
          var vY;
          const {
            text: QY,
            dropsCache: bY
          } = (0, VQ.m)((new TextDecoder).decode(YY.payload));
          uy ||= bY, (null === (vY = wy) || void 0 === vY ? void 0 : vY.conn) === YY.conn && (Oy = QY)
        } else if (YY.vB === kb.gc.ResumeComplete) {
          var qY;
          Py = YY.conn, YY.conn === my && (my = 0, Ay = Ly.has(YY.conn) ? 0 : YY.conn), null === (qY = Dy) || void 0 === qY || qY.resume.onResumeComplete(YY.conn)
        }
        return
      }
      YY.phase === Jb.D.Left ? by = YY.conn : YY.phase === Jb.D.Activated && (null === (QY = wy) || void 0 === QY ? void 0 : QY.conn) === YY.conn ? wy.activated = !0 : YY.phase === Jb.D.Resumed ? function(YY) {
        var QY, bY;
        ry = YY;
        const lY = Dy;
        if (null === lY || 0 === lY.heldConn || (null === (QY = xV) || void 0 === QY ? void 0 : QY.conn) !== YY || !xV.resume || null === ey) return;
        console.info(`${cB} the game resumed on conn ${YY}, waiting for its InitialInfo`);
        const HY = lY.heldConn;
        lY.heldConn = 0, xV.resume = !1, ey.conn = YY, (null === (bY = xy) || void 0 === bY ? void 0 : bY.conn) === HY && (xy = {
          conn: YY,
          info: xy.info
        }), Yb.c.apply({
          shopInfo: null,
          _shopVersion: NQ.c
        })
      }(YY.conn) : YY.phase === Jb.D.Held ? function(YY) {
        var QY;
        const bY = Dy,
          lY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.pendingHold) && void 0 !== QY ? QY : null;
        if (null !== bY && null !== lY && lY.conn === YY) return bY.pendingHold = null, bY.heldConn = YY, ry = 0, console.warn(`${cB} the core holds the game, reconnecting`), void bY.resume.onDropped(lY.token);
        if (YY === ry) {
          ry = 0;
          const QY = bV;
          null === QY || QY.isStopped || (console.info(`${cB} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), RZ(QY, "close", YY))
        }
      }(YY.conn) : YY.phase === Jb.D.Closed && (null === (bY = Dy) || void 0 === bY || null === (lY = bY.pendingHold) || void 0 === lY ? void 0 : lY.conn) === YY.conn && (Dy.heldConn === YY.conn ? function(YY) {
        const QY = YY.heldConn,
          bY = YY.dropCode;
        nZ(YY, "refused"), console.info(`${cB} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          NZ(QY, !1), rZ(QY, bY, "", !0)
        }))
      }(Dy) : Dy.pendingHold = null), YY.phase !== Jb.D.Held && YY.phase !== Jb.D.Left && YY.phase !== Jb.D.Closed || (Ly.add(YY.conn), YY.conn === Ay && (Ay = 0));
      const BY = Object.keys(Jb.D).find((QY => Jb.D[QY] === YY.phase)),
        VY = 0 === YY.code ? "" : ` (code ${YY.code})`;
      console.info(`${cB} conn ${YY.conn}: ${null!==BY&&void 0!==BY?BY:YY.phase}${VY}, ${Qy} raw messages so far`), (null === (HY = py) || void 0 === HY ? void 0 : HY.conn) !== YY.conn || YY.phase !== Jb.D.Left && YY.phase !== Jb.D.Closed || oZ(null), Fy !== YY.conn || YY.phase !== Jb.D.Left && YY.phase !== Jb.D.Closed || (Fy = null, null === py && null === fy && Hq.d.setGame(void 0));
      for (const pY of [...ty]) try {
        pY(YY.conn, YY.phase, YY.code)
      } catch (yY) {
        (0, Yl.m)(yY, `${cB} a connection listener threw`)
      }
    }
    const Lf = 9e4,
      mf = 1e3;

    function Pf() {
      (0, Pq.w)(), hp.forget(), null === py && null === fy || (0, YH.d)(), queueMicrotask((() => {
        lf(), (0, El.flushCrashReports)(GQ.b).then(GQ.i, GQ.i)
      }))
    }

    function rf() {
      const YY = bV;
      null === YY || YY.isStopped || null === xV || kV || !YY.hasPendingCommands() || hf(YY, !1, "budget")
    }

    function jf(YY) {
      var QY;
      const bY = py;
      YY.persisted || null === bY || (null === (QY = xV) || void 0 === QY ? void 0 : QY.conn) !== bY.conn || xV.left || bY.leave()
    }

    function hf(YY, QY, lY) {
      let HY = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const qY = kV;
      kV = !0;
      try {
        const BY = YY.rings.net.cursor >= OB;
        BY && "all" !== lY && !document.hidden && BC("backlog", `a shown tab's net-in is ${YY.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(YY, QY, lY, HY, vY, qY) {
          var BY, VY, yY, pY, ZY;
          if (Wp) return !1;
          const fY = performance.now();
          if (eC(YY, df), Wp || YY.isStopped) return !1;
          Sf() && IV("modelsIn");
          IZ(), MV = performance.now();
          const CY = MV;
          by = null, ly = !1, (0, JY.L)(), null === (BY = hV) || void 0 === BY || BY.beforeFrame(), Kv(MV, YY), (0, JY.D)(MV, gf), JV = !0;
          const oY = QY && Rf();
          let xY;
          try {
            xY = YY.frame(MV, oY, lY)
          } finally {
            JV = !1
          }
          if (!xY) return !1;
          const eY = YY.lastFrameKind;
          null === (VY = Qp) || void 0 === VY || VY.frame(YY, eY, {
            enteredMs: fY,
            coreStartMs: CY,
            raf: vY,
            nested: qY,
            skippedAnimationFrames: Yy
          }), qY || (Yy = 0);
          Ry.observe(null !== (yY = null === (pY = YY.lastHeader) || void 0 === pY ? void 0 : pY.chunksCancelled) && void 0 !== yY ? yY : 0);
          const DY = (0, Gb.d)(eY);
          (function(YY) {
            null !== kq && kq.afterFrame(performance.now(), YY)
          })(DY), null === (ZY = bp) || void 0 === ZY || ZY.frame(YY, MV), QY && (mp = DY);
          DY && ((0, ob.e)(MV), Fp.frame(MV), rp.end());
          if (null !== ky) try {
            ky.frameRan(YY, MV, performance.now(), eY)
          } catch (AY) {
            Gf(AY)
          }
          "drawn" === eY && Tf() && function() {
            for (const YY of [...Aq]) YY()
          }();
          YY.forEachNetOut(Jf);
          const GY = xV;
          null !== by && (null === GY || void 0 === GY ? void 0 : GY.conn) === by && kf(GY, pQ.g);
          Xf(YY), Ap.watching && function(YY) {
            const QY = Ap.frame(Gp, YY.headerWord(kb.H.LoadSteps));
            if (null === QY) return;
            setTimeout((() => {
              py === QY && Gp !== QY && (0, FY.z)()
            }), 0)
          }(YY);
          (function(YY) {
            const QY = 0 !== (YY.headerWord(kb.H.LoadSteps) & kb.V.JoinPreload);
            QY !== oy && (oy = QY, (0, El.setCrashAdPreload)(QY), (0, Ml._)())
          })(YY), QY && (! function(YY) {
            var QY, lY, HY, vY, qY;
            if (null === py || !Rf()) return;
            const BY = YY.headerWord(kb.H.LoadSteps);
            null === op || Gp === py && !op.frame(MV, 0 !== (BY & kb.Y.TerrainDrawn)) || (op = null);
            if (0 === (BY & kb.V.PlayerBound)) return;
            const VY = YY.lastHeader,
              yY = !Ey || 0 === (null === VY || void 0 === VY ? void 0 : VY.renderPending);
            !Vp && yY && (Vp = !0, performance.mark(iB));
            if (Gp === py) return;
            const pY = null !== (QY = null === VY || void 0 === VY ? void 0 : VY.firstView) && void 0 !== QY ? QY : Jb.R.NotYet;
            if (Ey && pY === Jb.R.NotYet) return void(0, qH.m)();
            if (Bp && (!0 !== (null === (lY = (0, kY.i)()) || void 0 === lY ? void 0 : lY.isSessionLive) || !yY)) return;
            var ZY;
            Gp = py, rp.shown(), Zq().view(), Ey && null !== ey && (0, rv.d)(ey.game, null !== (ZY = YY.firstViewTerrainCodes()) && void 0 !== ZY ? ZY : []);
            const fY = py;
            if (setTimeout((() => {
                if (py === fY) {
                  const YY = performance.now();
                  (0, qH.k)((() => {
                    py === fY && (0, FY.y)(YY)
                  }))
                }
              }), 0), null === (HY = EV) || void 0 === HY || HY.playable(), function() {
                clearTimeout(FV), FV = setTimeout((() => {
                  Df() && AC((YY => {
                    let {
                      prefetchWorldgenWorker: QY
                    } = YY;
                    QY()
                  }))
                }), MB)
              }(), ub(fY, LC), Bp) return;
            Bp = !0, xp.done(), Fp.shown(), performance.mark(iq.d), null === (vY = bp) || void 0 === vY || vY.view(), (0, cH.p)("render") && Promise.all([bY.e(104), bY.e(64)]).then((() => bY(7262))).then((YY => {
              let {
                renderDebugPlayable: QY
              } = YY;
              QY()
            }), (YY => {
              console.warn("The render debug topic didn't load", YY)
            }));
            const CY = Math.round(performance.now()),
              oY = YY.readViewQueuedPrograms();
            null !== oY && (0, FY.H)("wasm_view_links", CY, (0, KY.Vb)(oY));
            const xY = null === Cp || null === Zp ? 0 : Math.max(0, Zp - Cp),
              eY = null === Cp ? null : Math.max(0, CY - Cp),
              DY = Ey ? YY.readFirstViewWait(xY, null !== eY && void 0 !== eY ? eY : 0) : null;
            null !== DY && (0, FY.D)(DY);
            let GY = null;
            if (Ey && pY !== Jb.R.Drawn) {
              const QY = pY === Jb.R.HeldBackstop ? "held_draws" : "long",
                {
                  cause: bY
                } = nf(YY);
              if (console.warn(`${cB} playable at ${CY} ms on the first view's ${QY} backstop, ${bY}: it wasn't drawn whole in time`), GY = {
                  backstop: QY,
                  cause: bY
                }, (0, FY.H)("wasm_view_backstop", CY, `${QY}:${bY}`), "long" === QY) {
                var AY, LY;
                const QY = null !== (AY = null === (LY = ey) || void 0 === LY ? void 0 : LY.game) && void 0 !== AY ? AY : "";
                op = new QH.b((() => {
                  const {
                    cause: bY,
                    census: lY
                  } = nf(YY);
                  (0, El.reportFirstViewNoTerrain)(QY, bY, lY, BV), (0, RQ.s)("noTerrain")
                }))
              }
            } else console.info(`${cB} playable at ${CY} ms${Ey?"":" (no renderer)"}`);
            null === (qY = Qp) || void 0 === qY || qY.playable({
              at: CY,
              sinceBoundMs: eY,
              rendererBound: Ey,
              shownBy: GY
            }), setTimeout(ay, 0), (0, vb.e)().catch((YY => {
              console.error(`${cB} item sprites didn't load, so item particles show the missing texture`, YY)
            })), Xv.b.warm()
          }(YY), DY && null !== py && 0 !== (YY.headerWord(kb.H.LoadSteps) & kb.Y.MeshLanded) && (Lp = py), (0, Tv.h)(null !== py && Lp === py && Gp !== py), (0, Tv.j)(null !== py));
          (0, Fl.Q)(YY, {
            worldgen: eV,
            mesh: LV
          }),
          function(YY) {
            YY.forEachEvent(Dv);
            for (const QY of ev) try {
              (0, Cv.c)(QY)
            } catch (AY) {
              if ((0, Yl.i)(AY)) {
                YY.crashOn(Fl.n, AY);
                break
              }
              console.error(`${Fv} an input action listener threw`, AY)
            }
            ev.length = 0
          }(YY), HY && (0, Db.b)();
          return !YY.isStopped
        }(YY, QY, "all" === lY || BY, HY, "animationFrame" === vY && !qY, qY)
      } finally {
        kV = qY, qY || (XV = performance.now(), fZ())
      }
    }

    function wf(YY) {
      console.error(`${cB} a frame-start listener threw`, YY)
    }

    function df() {
      var YY, QY, bY, lY;
      null === (YY = dV) || void 0 === YY || YY.drain(XB, TB), null === (QY = OV) || void 0 === QY || QY.drain(XB), null === (bY = WV) || void 0 === bY || bY.drain(performance.now()), My(XB), null === (lY = iV) || void 0 === lY || lY.drain()
    }

    function gf(YY) {
      console.error(`${cB} a before-frame listener threw`, YY)
    }

    function zf(YY) {
      var QY, bY;
      const lY = bV;
      if (null === lY) return;
      if (tf()) return void Fp.shown();
      const HY = Fp.end(YY, performance.now());
      if (null === HY) return;
      const {
        cause: vY,
        census: qY,
        loadSteps: BY
      } = nf(lY), VY = {
        cause: vY,
        bound: 0 !== (BY & kb.V.PlayerBound),
        preload: 0 !== (BY & kb.V.JoinPreload),
        startupLoaded: Rf(),
        renderPending: null !== (QY = null === (bY = lY.lastHeader) || void 0 === bY ? void 0 : bY.renderPending) && void 0 !== QY ? QY : 0,
        wait: lY.readFirstViewWait(0, 0),
        canvasEmpty: null !== Jy && (0, bH.f)(Jy.element, Jy.canvas)
      };
      VY.bound && null === VY.wait && console.warn(`${cB} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, El.reportFirstViewUnshown)(Dp, HY, VY, qY, BV), "hidden" !== YY && "pagehide" !== YY || (0, El.flushCrashReports)(GQ.b)
    }

    function uf() {
      document.hidden ? (Pp = !0, zf(Wf())) : Fp.pageShown(performance.now())
    }

    function Of() {
      zf(document.hidden ? Wf() : "pagehide")
    }

    function Wf() {
      return (0, el.e)(performance.now()) ? "ad" : "hidden"
    }

    function tf() {
      var YY;
      return !0 === (null === (YY = bV) || void 0 === YY ? void 0 : YY.isStopped) || Wp || (0, Pq.h)()
    }

    function Ef() {
      var YY, QY, bY;
      return null !== (YY = null !== (QY = null === (bY = ey) || void 0 === bY ? void 0 : bY.game) && void 0 !== QY ? QY : Cy) && void 0 !== YY ? YY : ""
    }

    function Uf() {
      Kp || (Kp = !0, xp.start(performance.now(), document.hidden, yV && null !== bV ? "core_ready" : "boot") && (ep = !0, document.addEventListener("visibilitychange", If), window.addEventListener("pagehide", sf), wp && (VY.n.subscribe("leftPlayPage", (() => {
        Nf("left")
      })), VY.n.subscribe("joinFailed", (() => {
        xp.done()
      }))), (0, El.warmCrashCounts)()))
    }

    function Nf(YY) {
      var QY, bY;
      if (tf() || "left" !== YY && wp && !(0, Kl.g)(window.location.pathname)) return void xp.done();
      const lY = performance.now(),
        HY = xp.end(YY, lY);
      if (null === HY) return;
      const vY = null !== (QY = null === (bY = (0, fY.c)()) || void 0 === bY ? void 0 : bY.endedAt) && void 0 !== QY ? QY : null,
        qY = (0, fY.f)() ? "showing" : null !== vY && vY >= lY - HY.waitedMs ? "shown" : "none";
      (0, El.reportBootUnshown)(Ef(), HY, {
        matchmaking: (0, bb.e)(),
        pack: (0, xY.e)(),
        videoAd: qY
      }, BV), "hidden" !== YY && "pagehide" !== YY || (0, El.flushCrashReports)(GQ.b)
    }

    function If() {
      document.hidden ? Nf("hidden") : xp.pageShown(performance.now())
    }

    function sf() {
      Nf(document.hidden ? "hidden" : "pagehide")
    }

    function nf(YY) {
      const QY = (0, kY.i)(),
        bY = (0, kY.q)(),
        lY = null === QY || null === bY ? null : bY.readDrawCensus(QY.api),
        HY = YY.headerWord(kb.H.LoadSteps);
      return {
        cause: (0, QH.e)(HY, lY),
        census: lY,
        loadSteps: HY
      }
    }
    const Mf = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function af(YY) {
      return Object.entries(Mf).filter((QY => {
        let [bY] = QY;
        return 0 !== (YY & kb.Y[bY])
      })).map((YY => {
        let [, QY] = YY;
        return QY
      }))
    }

    function Xf(YY) {
      var QY;
      if (Bp) return void
      function(YY) {
        var QY;
        const bY = !0 === (null === (QY = wy) || void 0 === QY ? void 0 : QY.activated) ? wy.join : null,
          lY = pp.take(YY.headerWord(kb.H.LoadSteps), {
            activated: bY,
            joining: fy,
            joined: null !== py
          });
        if (0 === lY) return;
        const HY = performance.now();
        for (const vY of af(lY))(0, FY.B)(vY, HY)
      }(YY);
      if (null === Zp && Rf() && (Zp = performance.now()), null === py || 0 === (YY.headerWord(kb.H.LoadSteps) & kb.V.PlayerBound) ? Cp = null : Cp ??= performance.now(), null === fy && null === py) return;
      null === Zp || fp || (fp = !0, (0, FY.H)("wasm_startup_loaded", Zp));
      let bY = 0;
      null !== py ? bY = -1 : !0 === (null === (QY = wy) || void 0 === QY ? void 0 : QY.activated) && (bY = ~kb.Y.TerrainDrawn);
      const lY = YY.headerWord(kb.H.LoadSteps) & bY & ~yp;
      if (0 === lY) return;
      yp |= lY;
      const HY = performance.now();
      0 !== (lY & kb.Y.PlayerChunk) && (xp.done(), Fp.playerChunk(HY, document.hidden), Dp = Ef(), (0, El.warmCrashCounts)());
      for (const vY of af(lY))(0, FY.H)(vY, HY)
    }

    function Tf() {
      return Ey && Rf()
    }

    function Rf() {
      return tV && Sf()
    }

    function Sf() {
      return null === dV || dV.startupDone
    }

    function Jf(YY, QY) {
      const bY = xV;
      (null === bY || void 0 === bY ? void 0 : bY.conn) === YY ? kf(bY, QY) : qy++
    }

    function kf(YY, QY) {
      const {
        ws: bY
      } = YY;
      return bY.readyState === WebSocket.OPEN ? (bY.send(QY), !0) : bY.readyState === WebSocket.CONNECTING && YY.pendingBytes + QY.byteLength <= NB ? (YY.pending.push(QY.slice()), YY.pendingBytes += QY.byteLength, !0) : (qy++, !1)
    }

    function YC() {
      return null !== py && Tf()
    }

    function QC() {
      var YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY, KY, eY;
      Wp = !0, jp.stop(), rp.end(), (0, Xq.endLookDebugTake)(), kq = null, sZ(), (0, JY.H)().unlockPointer(), (0, JY.G)(null), null === (YY = wV) || void 0 === YY || YY(), wV = null, null === (QY = (0, kY.q)()) || void 0 === QY || QY.followCursorAim(null), (0, Db.r)(), (0, kY.e)(), qV.stop(), null === (bY = Hp) || void 0 === bY || bY(), Hp = null, null === (lY = vp) || void 0 === lY || lY(), vp = null, null === (HY = qp) || void 0 === HY || HY(), qp = null,
        function() {
          var YY;
          Vq = null, yq = null, null === (YY = pq) || void 0 === YY || YY.sessionStopped()
        }(), null === (vY = ky) || void 0 === vY || vY.stop(), ky = null, null === (qY = Yp) || void 0 === qY || qY.stop(), Yp = null, (0, BH.i)(null), null === (BY = KV) || void 0 === BY || BY(), KV = null, null === (VY = eV) || void 0 === VY || VY.stop(), eV = null, null === (yY = LV) || void 0 === yY || yY.stop(), LV = null, null !== (pY = HV) && void 0 !== pY && null !== (ZY = pY.textures) && void 0 !== ZY && ZY.assets && (0, Qq.m)(null), null === (fY = HV) || void 0 === fY || fY.stop(), HV = null, vV = null;
      const DY = mV;
      mV = null, DY && (DY.stop(), xC(DY)), null === (CY = OV) || void 0 === CY || CY.dispose(), OV = null, null === (oY = WV) || void 0 === oY || oY.dispose(), WV = null, dV = null, null === (FY = zV) || void 0 === FY || FY(), zV = null, null === (xY = cV) || void 0 === xY || xY(), cV = null, null !== SV && (clearTimeout(SV), SV = null), null === (KY = hV) || void 0 === KY || KY.stop(), hV = null, BZ(), Hq.d.release(), OZ();
      const GY = iV;
      iV = null;
      try {
        null === GY || void 0 === GY || GY.dispose()
      } catch (AY) {
        console.warn(`${cB} the sky's images didn't release`, AY)
      }(0, Rv.c)(null), null === (eY = YV) || void 0 === eY || eY.pagePreviews().endSession(null === (0, IQ.m)())
    }

    function bC(YY) {
      if (!(0, yY.h)() || null !== Ip) return;
      let QY = null,
        bY = null,
        lY = !1,
        HY = !1;
      const vY = {
        cancel: () => {
          var YY;
          lY = !0, HY || Zq().releaseHeld(), null !== QY && (clearTimeout(QY), QY = null), null === (YY = bY) || void 0 === YY || YY(), bY = null, Ip === vY && (Ip = null)
        }
      };
      Ip = vY;
      let qY = performance.now();
      const BY = () => {
          QY = setTimeout(VY, 500)
        },
        VY = () => {
          var VY, pY;
          if (QY = null, lY) return;
          const ZY = (fY = function(YY) {
            var QY, bY;
            const lY = bV;
            return {
              on: (0, yY.h)(),
              playPage: wp,
              sessionLive: yV && null !== lY && !lY.isStopped && !Wp && !Np,
              inGame: null !== py || null !== fy || null !== wy,
              replay: YY,
              leaveShown: null !== zy || null !== Dy,
              socketOpen: null !== xV && !xV.left,
              leaveUnwalked: ly || kV || JV,
              previewsOpen: null !== YV && !YV.pagePreviews().canDropInstance(),
              previewsStopped: null !== (QY = null === (bY = YV) || void 0 === bY ? void 0 : bY.pagePreviews().isStopped) && void 0 !== QY && QY,
              loaderCan: (0, sQ.e)()
            }
          }(YY())).on ? fY.playPage ? fY.sessionLive ? fY.inGame ? {
            reason: "inGame",
            wait: "never"
          } : fY.replay ? {
            reason: "replay",
            wait: "never"
          } : fY.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : fY.loaderCan ? fY.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : fY.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : fY.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : fY.previewsOpen ? {
            reason: "previewsOpen",
            wait: "previews"
          } : null : {
            reason: "loaderCannot",
            wait: "never"
          } : {
            reason: "noSession",
            wait: "never"
          } : {
            reason: "notPlayPage",
            wait: "never"
          } : {
            reason: "off",
            wait: "never"
          };
          var fY;
          if (null === ZY) return HY = !0, vY.cancel(), void
          function() {
            var YY, QY, bY, lY, HY, vY, qY, BY;
            const VY = bV;
            if (null === VY) return;
            const yY = performance.now();
            let pY = null;
            try {
              pY = (0, IQ.n)()
            } catch {
              pY = null
            }
            const ZY = null === pY ? 0 : pY.buffer.byteLength / 1048576;
            VY.retire(), QC(), null === (YY = Up) || void 0 === YY || YY(), Up = null;
            const fY = null === (QY = null === (bY = YV) || void 0 === bY ? void 0 : bY.pagePreviews().dropInstance()) || void 0 === QY || QY;
            null === (lY = Ep) || void 0 === lY || null === (HY = lY.__destroy_into_raw) || void 0 === HY || HY.call(lY), Ep = null, bV = null, VV = null, XB = null, TB = null, Ey = !1, Iy = null, Uy = null, Jy = null, EV = null, tV = !1, YZ.forgetInstance(), null === (vY = YV) || void 0 === vY || vY.pageBuiltInAnimationPack().forgetInstance(), null === (qY = tb.wasmNetReady) || void 0 === qY || qY.call(tb, (() => 0)), delete window[Eq], PV = null;
            const CY = zp;
            if (zp = null, ip = null === CY ? 0 : Lb(CY), null === (BY = gp) || void 0 === BY || BY.remove(), gp = null, !fY) return void Hf("the previews kept the page's renderer as the core recycled");
            try {
              var oY;
              null === (oY = pY) || void 0 === oY || oY.grow(0)
            } catch (FY) {
              console.warn(`${cB} the old core's memory would not detach its views`, FY)
            }
            if (!(0, sQ.t)()) return void Hf("the loader kept the core's instance as it recycled");
            pY = null, yV = !1, fV = ZV(), Wp = !1, Np = !0, sp++, qV.resume(), (0, Pq.d)(), globalThis.__bloxdCoreRecycles = sp, console.info(`${cB} core recycled: ${ZY.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-yY)} ms`)
          }();
          const CY = null !== (VY = null === (pY = YV) || void 0 === pY ? void 0 : pY.pagePreviews()) && void 0 !== VY ? VY : null;
          if ("previews" !== ZY.wait || null === CY) return "poll" !== ZY.wait || performance.now() - qY >= 15e3 ? (vY.cancel(), void console.info(`${cB} core kept: ${ZY.reason}`)) : void BY();
          bY = CY.onIdle((() => {
            bY = null, lY || (qY = performance.now(), BY())
          }))
        };
      (0, yY.d)().then((YY => {
        if (!lY) {
          if (null !== YY) return vY.cancel(), void console.info(`${cB} core kept: ${YY}`);
          qY = performance.now(), BY()
        }
      }))
    }

    function lC() {
      qV.freeSounds()
    }

    function HC() {
      var YY;
      if (null === (YY = Ip) || void 0 === YY || YY.cancel(), !Np) return;
      Np = !1;
      const QY = performance.now();
      Jp(tp, (() => {})), fV.then((YY => {
        console.info(`${cB} core rebooted after recycle ${sp}: ${null===YY?"failed":"running"} in ${Math.round(performance.now()-QY)} ms`)
      }))
    }

    function vC(YY, QY) {
      var bY, lY;
      const HY = null !== (bY = null === (lY = mV) || void 0 === lY ? void 0 : lY.details()) && void 0 !== bY ? bY : {},
        vY = YY.site === wB || YY.site === dB || YY.site === El.RENDER_RELOAD_SITE || YY.site === gB ? YY.error instanceof WebAssembly.RuntimeError || YY.error instanceof Vl.d : !(0, fl.H)(YY.error) && (0, Fl.K)(YY);
      vY && YY.error instanceof Error && (0, IQ.M)(YY.error);
      const qY = vY || YY.site === Fl.B ? (0, El.readTrap)(YY.error) : null,
        BY = null !== qY && (0, bl.f)(qY.kind, qY.refusedBytes) ? qY.refusedBytes : 0,
        VY = (0, ul.n)(),
        yY = null === PV ? (0, nv.k)(function() {
          try {
            return (0, IQ.n)().buffer.byteLength
          } catch {
            return 0
          }
        }(), BY, VY) : PV.ceilingMayRefuse(BY, VY),
        pY = BY > 0 && !yY && vf() && !(0, Pq.h)() ? (0, ul.o)() : void 0;
      var ZY;
      if (QC(), (0, Pq.h)()) return hp.releaseNow(), console.warn(`${cB} the session stopped at ${YY.site} as the page reloads`, YY.error), void((0, fl.H)(YY.error) || (null === (ZY = YY.header) || void 0 === ZY ? void 0 : ZY.lastError) === Jb.F.CoreBusy || (0, El.reportStoppedCore)(YY, QY, qY, {
        memoryDetails: HY,
        memoryStep: pY
      }));
      (0, El.showCrash)(YY, QY, qY, {
        memoryDetails: HY,
        memoryStep: pY
      })
    }

    function qC(YY) {
      var QY, bY;
      let {
        text: lY,
        reload: HY,
        stillBlocked: vY
      } = YY;
      if (Op) return;
      Op = !0, xp.done(), (0, Ml.qb)(), null === (QY = zy) || void 0 === QY || QY.abort(), zy = null, Hq.d.release();
      const qY = wp ? null !== (bY = lY.cancel) && void 0 !== bY ? bY : "general:back" : null;
      !async function(YY, QY, bY) {
        let lY = YY;
        for (; await WQ(lY) && QY;) {
          if (null === bY || Pb(!1) || Pb(!0)) return void(0, GQ.i)();
          lY = bY
        }
        wp && (0, GQ.e)("/")
      }({
        ...lY,
        cancel: qY
      }, HY, null === vY ? null : {
        ...vY,
        cancel: qY
      })
    }

    function BC(YY, QY) {
      const bY = performance.now();
      return !(bY - Hy[YY] < IB) && (Hy[YY] = bY, console.warn(`${cB} ${QY}`), !0)
    }

    function VC(YY) {
      const {
        input: QY,
        net: bY,
        worker: lY
      } = YY.rings, HY = YY.optionsDropped, vY = QY.dropped + HY + bY.dropped + lY.dropped + qy;
      vY !== vy && BC("dropped", `${vY} records dropped so far (input ${QY.dropped}, options ${HY}, net ${bY.dropped}, worker ${lY.dropped}, net-out ${qy})`) && (vy = vY)
    }

    function yC() {
      var YY, QY;
      const bY = (0, nl.f)();
      if (null === bY) return null;
      const lY = (0, qq.g)((0, kl.h)(bY), Zq().distanceCeiling());
      return {
        ...lY,
        horizontal: Math.min(lY.horizontal, null !== (YY = null === (QY = mV) || void 0 === QY ? void 0 : QY.shedDistanceInUse()) && void 0 !== YY ? YY : 1 / 0)
      }
    }

    function pC(YY) {
      var QY;
      return (null === (QY = zp) || void 0 === QY ? void 0 : QY.surface) === YY
    }
    const ZC = new WeakSet;

    function fC(YY) {
      var QY, bY;
      return {
        samples: Ey ? Sy : null,
        sunShadows: YY,
        renderDistance: null !== (QY = null === (bY = yC()) || void 0 === bY ? void 0 : bY.horizontal) && void 0 !== QY ? QY : null
      }
    }

    function CC(YY) {
      Cy = YY, (0, Ml._)()
    }

    function oC() {
      var YY, QY, bY;
      const lY = yC();
      return {
        ...null === (YY = mV) || void 0 === YY ? void 0 : YY.pageKillSnapshot(),
        renderDistance: null !== (QY = null === lY || void 0 === lY ? void 0 : lY.horizontal) && void 0 !== QY ? QY : null,
        renderDistanceVertical: null !== (bY = null === lY || void 0 === lY ? void 0 : lY.vertical) && void 0 !== bY ? bY : null,
        chunkCap: rV,
        budgetBasis: jV,
        renderBackend: (0, Pq.M)(),
        adPreload: oy,
        ...Zq().snapshot(),
        ...sp > 0 && {
          coreRecycles: sp
        },
        ...(0, al.e)(Cy)
      }
    }

    function FC() {
      var YY, QY, bY, lY;
      if (null === mV) return Np ? function() {
        const YY = new Mq.e(null, {
            storedChunks: () => 0,
            gpuBytes: () => ip,
            jsHeapBytes: Mq.l,
            jsHeapFloorBytes: (0, Mq.h)((0, Rl.e)())
          }),
          QY = (0, IQ.I)() ? (0, IQ.n)().buffer.byteLength : 0;
        return YY.read(QY), {
          wasmMainMiB: Math.round(QY / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: sp,
          ...YY.snapshot(),
          renderBackend: (0, Pq.M)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const HY = null !== (YY = null === (QY = Jy) || void 0 === QY ? void 0 : QY.canvas) && void 0 !== YY ? YY : null;
      return {
        ...mV.pageKillSnapshot(),
        renderBackend: (0, Pq.M)(),
        canvasW: null !== (bY = null === HY || void 0 === HY ? void 0 : HY.width) && void 0 !== bY ? bY : null,
        canvasH: null !== (lY = null === HY || void 0 === HY ? void 0 : HY.height) && void 0 !== lY ? lY : null,
        canvasMP: null === HY ? null : Math.round(HY.width * HY.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === HY ? null : Sy,
        ...sp > 0 && {
          coreRecycles: sp
        }
      }
    }

    function xC(YY) {
      var QY;
      console.info(`${cB} wasm memory at the session's end`, YY.details());
      const {
        wasmMainMiB: bY,
        wasmWorkersMiB: lY,
        peakStoredChunks: HY
      } = YY.pageKillSnapshot(), vY = navigator.deviceMemory;
      (0, eY.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: bY,
        wasmWorkersMiB: lY,
        peakStoredChunks: HY
      }, {
        client: "wasm",
        renderBackend: null !== (QY = (0, Pq.M)()) && void 0 !== QY ? QY : "none",
        os: (0, Xl.getOperatingSystem)(),
        deviceMemory: String(null !== vY && void 0 !== vY ? vY : "unreported")
      })
    }

    function KC() {
      null !== mV && (mV.refreshStats(), xC(mV))
    }

    function eC(YY, QY) {
      if (!YY.isStopped) try {
        QY()
      } catch (bY) {
        YY.crash(Fl.E, bY)
      }
    }

    function DC() {
      return DV ??= bY.e(96).then((() => bY(55814))).catch((YY => {
        throw DV = null, YY
      })), DV
    }
    async function GC() {
      const {
        createWorldgenWorker: YY,
        worldgenWorkerReady: QY
      } = await DC();
      return await QY(), YY
    }

    function AC(YY) {
      var QY;
      null === (QY = DV) || void 0 === QY || QY.then(YY, (() => {}))
    }
    const LC = {
      joined: () => py,
      halted: () => Wp
    };

    function mC() {
      return performance.now() - Math.max(XV, TV) >= sB
    }

    function PC(YY) {
      const QY = document.hidden || RV ? "all" : "budget";
      RV = !0;
      const bY = hf(YY, !1, QY);
      var lY;
      bY && (VC(YY), null === (lY = mV) || void 0 === lY || lY.afterFrame());
      return bY
    }

    function rC(YY) {
      YY.isStopped || 0 === YY.rings.net.cursor || mC() && !PC(YY) || YY.rings.net.cursor > 0 && performance.now() - TV >= sB / 2 && function(YY) {
        SV ??= setTimeout((() => {
          SV = null, rC(YY)
        }), sB)
      }(YY)
    }

    function jC(YY, QY) {
      return async function(YY, QY, bY) {
        let {
          stop: lY,
          stillWanted: HY,
          beforeReload: vY
        } = bY;
        const qY = await (0, Pv.j)(YY, {
          stillWanted: HY,
          beforeReload: async () => {
            lY(), await Promise.all([(0, El.flushCrashReports)(GQ.b), null === vY || void 0 === vY ? void 0 : vY()])
          },
          reload: GQ.i
        });
        return qY || QY(), qY
      }(YY, QY, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: QC
      })
    }
    let cC = !1;

    function hC() {
      return cC = !0, async function(YY, QY, lY) {
        const {
          gamePackSource: HY
        } = await bY.e(151).then((() => bY(43523)));
        await Ff.packStep(YY, ((bY, vY) => bY.packForGame(YY, HY(QY), vY, lY)), lY)
      }(...arguments)
    }

    function wC(YY) {
      ! function(YY, QY) {
        YY((YY => {
          null === YY || void 0 === YY || YY.subscribe((YY => {
            let {
              pack: bY,
              gameSource: lY
            } = YY;
            QY(null === lY || null === bY ? null : {
              pack: bY,
              source: "" === lY ? null : lY
            })
          }))
        }))
      }(ff, YY)
    }
    let dC = !1,
      gC = null,
      zC = !1,
      iC = !1;

    function uC() {
      var YY;
      dC || (dC = !0, uQ = (YY, QY) => (0, rQ.w)(jQ.g.get().getCurrentLanguageCode(), YY, QY), Sp("play", eQ), (0, CY.q)(new TC), BY.gameBridge.attach(BQ), NC().catch((() => {})), (0, kY.s)((YY => {
        wQ(YY.setTextHost)
      })), YY = tC, iy.add(YY), function(YY) {
        for (const QY of UV) YY(QY);
        NV.add(YY)
      }((YY => {
        WC(OC[YY])
      })))
    }
    const OC = {
      booted: vY.l.INITIALISE_NOA,
      texturesIn: vY.l.REGISTRATION,
      modelsIn: vY.l.SETUP_LIFEFORMS
    };

    function WC(YY) {
      VY.n.Rp("matchmakeAndPlayStepCompleted", {
        step: YY,
        totalSubSteps: 1
      })
    }

    function tC(YY) {
      if (!zC) return;
      const {
        gameNameWithVariation: QY,
        lobbyName: bY
      } = (0, CY.e)();
      if (YY.code === lY.e.serverUpdating.code && !(0, CY.l)()) return (new TC).leaveLive(), void UC(QY, bY);
      aY.c.leftGame(QY, YY.code), VY.n.Rp("unwantedLeftGame", {
        reason: EC(YY),
        requiresRefresh: YY.requiresRefresh,
        canReconnect: null !== YY.reconnect,
        automaticallyReconnect: YY.reconnecting,
        canPlayAgain: YY.canPlayAgain,
        gameNameWithVariation: QY,
        lobbyName: bY,
        leaveCode: YY.code
      }), (new TC).leaveLive()
    }

    function EC(YY) {
      return null !== YY.reasonKey ? {
        translationKey: YY.reasonKey
      } : "gameOrPluginKick" === YY.name ? (0, tQ.e)(YY.reason) : `You have disconnected from the server.\n${YY.reason}`
    }

    function UC(YY, QY) {
      var lY;
      lY = (0, pY.D)(YY, QY), Promise.resolve().then((() => bY(1968))).then((YY => {
        let {
          navigatePreserveSearch: QY
        } = YY;
        QY(lY)
      })).catch((YY => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", YY), (0, GQ.e)(lY)
      }))
    }

    function NC() {
      return gC ??= Promise.all([bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(119), bY.e(329), bY.e(330), bY.e(118), bY.e(311), bY.e(300), bY.e(123), bY.e(61)]).then((() => bY(43468))).then((YY => {
        try {
          YY.attachPlayGameSources()
        } catch (QY) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", QY),
            function(YY) {
              fV.then((QY => {
                null === QY || QY.isStopped || Wp ? console.warn(`${cB} the play sources threw as they attached, after the client stopped`, YY) : vC({
                  site: gB,
                  error: YY,
                  header: null
                }, BV)
              }))
            }(QY), QY
        }
      }), (YY => {
        throw gC = null, new kY.c(YY)
      })), gC
    }

    function IC() {
      const YY = (0, yQ.e)().catch((YY => {
        throw new kY.c(YY)
      }));
      return Promise.all([NC(), YY]).then((() => {}))
    }
    async function sC(YY, QY) {
      uC(), cC = !0, zC = !0;
      let bY = {
          place: YY.place,
          matchedAt: YY.matchedAt
        },
        qY = YY.place.gameNameWithVariation;
      const BY = (0, fY.f)();
      let VY = null;
      const yY = await bZ({
        matchmake: async () => {
          let QY = bY;
          if (bY = null, null === QY) {
            const bY = await YY.rematch();
            if (bY.isError()) throw VY = bY.asError().forward(), new Error(bY.asError().message);
            QY = {
              place: bY.getValue(),
              matchedAt: performance.now()
            }
          }
          qY = QY.place.gameNameWithVariation, await (0, xY.f)();
          return {
            target: await (0, fQ.f)(YY.userContext, QY.place, Cf(), BY),
            matchedAt: QY.matchedAt,
            freshMs: fQ.d
          }
        },
        pageReady: IC,
        onFailure: (YY, QY) => {
          null === VY && function(YY, QY) {
            xp.done(), (0, El.reportPageJoinFailure)(YY, BV, QY)
          }(YY, {
            sinceJoinStartMs: QY,
            game: qY
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => YY.userContext.invalidateTrafficCode(),
        signal: QY
      });
      switch (yY.kind) {
        case "joined":
          if (BY) {
            setTimeout((() => {
              UY.ready()
            }), 0);
            const {
              game: YY
            } = yY;
            (0, fY.t)((() => {
              YY.endJoinAd() && ((0, FY.A)(), UY.adEnded())
            }))
          }
          return iC || (iC = !0, nY.k.setItem(IY.Sb, nY.k.getItem(IY.Sb) + 1), (0, sY.is99NightsCrazyGamesBundle)() && nY.k.setItem(IY.Rb, nY.k.getItem(IY.Rb) + 1)), zC ? (WC(vY.l.CONNECT_TO_GAME_SERVER), WC(vY.l.SHADER_PACK), function() {
            var YY, QY;
            return null !== (YY = null === (QY = EV) || void 0 === QY ? void 0 : QY.runsInJoinedGame()) && void 0 !== YY && YY
          }() && (0, NY.reportShaderPackSession)(YY.userContext, qY).catch((YY => {
            console.error("Failed to report the shader pack session", YY)
          })), function() {
            const YY = function() {
              var YY, QY;
              return null !== (YY = null === (QY = EV) || void 0 === QY ? void 0 : QY.couldntRunInJoinedGame()) && void 0 !== YY ? YY : null
            }();
            null !== YY && (0, NY.reportShaderPackCouldntRun)(YY)
          }(), HY.d.value(void 0)) : XC("The server ended the game as it joined");
        case "failed":
          if (!yY.reloading) {
            if (null !== VY) return VY;
            if ((yY.error instanceof pQ.h || yY.error instanceof pQ.c) && yY.error.code === lY.e.serverUpdating.code) {
              if (QY.aborted) return XC("Left the game while it loaded");
              const {
                gameNameWithVariation: YY,
                lobbyName: bY
              } = (0, CY.e)();
              return UC(YY, bY), XC("The server is updating")
            }
            return yY.error instanceof DQ.c ? HY.d.errorWithCode(yY.error.messageKey, vY.l.SHADER_PACK, {
              severity: "medium"
            }) : HY.d.errorWithCode(function(YY) {
              if (YY instanceof pQ.u || YY instanceof RY.d) return YY.message;
              if (nC(YY)) return (0, VQ.l)(YY.code, YY.serverText);
              return VQ.e
            }(yY.error), vY.l.CONNECT_TO_GAME_SERVER, {
              error: MC(yY.error) ? yY.error : void 0,
              severity: aC(yY.error),
              gameServerUnreachable: (0, ZQ.c)(yY.error),
              joinFailure: (0, ZQ.i)(yY.error),
              rematch: (0, XY.d)(yY.error),
              gameRefused: (0, TY.d)(yY.error)
            })
          }
          return XC("Reloading into the new build");
        case "stopped":
          return XC("The game client stopped, and shows why");
        case "iQ":
          return XC("Left the game while it loaded")
      }
    }

    function nC(YY) {
      return YY instanceof pQ.h || YY instanceof pQ.c && "attach" !== YY.stage
    }

    function MC(YY) {
      return !(YY instanceof pQ.u) && !nC(YY) && void 0 === (0, ZQ.c)(YY)
    }

    function aC(YY) {
      return nC(YY) ? YY instanceof pQ.c && (0, VQ.i)(YY.code).requiresRefresh ? "medium" : "low" : MC(YY) || YY instanceof pQ.u ? "medium" : "low"
    }

    function XC(YY) {
      return HY.d.errorWithCode(YY, vY.l.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        iQ: !0
      })
    }
    class TC {
      leave(YY) {
        if ((0, SY.e)()) {
          var QY, bY;
          if ((0, qY.b)()) return;
          (0, oY.c)(!0 === (null === (QY = (0, SY.i)()) || void 0 === QY || null === (bY = QY.currentViewer) || void 0 === bY ? void 0 : bY.unsavedChanges), YY)
        } else this.leaveLive()
      }
      leaveLive() {
        var YY;
        cC && (null === (YY = Cf()) || void 0 === YY || YY.endGamePack());
        if (!zC) return;
        zC = !1, (0, MY.e)();
        try {
          var QY;
          null === (QY = (0, kY.q)()) || void 0 === QY || QY.clearWasmCameraScreen()
        } catch (lY) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", lY)
        }
        const {
          gameNameWithVariation: bY
        } = (0, CY.e)();
        try {
          KZ((0, yY.h)())
        } finally {
          (0, CY.r)({
            websocketUrl: null
          }), VY.n.Rp("leaveGame", {
            gameNameWithVariation: bY
          }), (0, ZY._)(), bC(SY.e)
        }
      }
      isReplay() {
        return (0, SY.e)()
      }
    }
  },
  43368: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      i: () => lY,
      j: () => BY,
      k: () => qY
    });
    const lY = 12e4,
      HY = 3e4,
      vY = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: YY => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", YY), () => {
          document.removeEventListener("visibilitychange", YY)
        })
      };

    function qY(YY) {
      return `it sent no start within ${Math.round(YY)} ms`
    }
    class BY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vY;
        this.timeoutMs = YY, this.onTimeout = QY, this.now = bY, this.visibility = lY, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = lY.listen((() => {
          this.onVisibility()
        })), lY.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const YY = this.step;
        return null === YY ? 0 : Math.min(this.now() - YY.at, YY.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const YY = this.timeoutMs - this.counted;
        if (YY <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const QY = Math.min(YY, 5e3);
        this.step = {
          at: this.now(),
          ms: QY
        }, this.arm(QY, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(YY, QY) {
        this.timer = setTimeout((() => {
          this.timer = null, QY()
        }), YY)
      }
    }
  },
  38006: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(912);

    function HY(YY) {
      return [Math.max(lY.f.maxChunkHorizAddDistance, YY[0]), Math.max(lY.f.maxChunkVertAddDistance, YY[1])]
    }
  },
  43286: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);