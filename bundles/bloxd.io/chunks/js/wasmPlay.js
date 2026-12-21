export const id = 93;
export const ids = [93];
export const modules = {
  43929: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      g: () => Yk
    });
    const rk = "The world isn't loaded, so no blocks can be seen.",
      Yk = "The world isn't loaded, so nothing in it can be seen."
  },
  12726: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(Rk * kk.length))]
    }

    function Yk(kk) {
      return kk.toFixed(1)
    }
    jk.d(Rk, {
      c: () => Yk,
      d: () => rk
    })
  },
  38925: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    const rk = new Set(["chunkBorders"])
  },
  42346: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      f: () => rk
    });
    const rk = 3,
      Yk = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39181: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Uk
    });
    var rk = jk(2082),
      Yk = jk(4904),
      Qk = jk(4921);

    function wk(kk) {
      var Rk;
      return {
        ...Yk.e.store,
        yaw: Yk.e.store.yaw + (null !== (Rk = rk.d[kk].previewYaw) && void 0 !== Rk ? Rk : 0)
      }
    }

    function Tk(kk, Rk) {
      kk instanceof Promise ? kk.then(Rk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : Rk(kk)
    }
    class ck {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Tk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var Rk;
        this.view = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.show(kk)
      }
      resize(kk, Rk) {
        var jk;
        this.size = {
          width: kk,
          height: Rk
        }, null === (jk = this.opened) || void 0 === jk || jk.resize(kk, Rk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class yk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), Tk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [Rk, jk] of this.cosmetics) kk.setCosmetic(Rk, jk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, Rk) {
        var jk;
        this.cosmetics.set(kk, Rk), null === (jk = this.opened) || void 0 === jk || jk.setCosmetic(kk, Rk)
      }
      setNametag(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setNametag(kk)
      }
      playEmote(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.playEmote(kk)
      }
      setArmour(kk) {
        var Rk;
        this.armour = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setArmour(kk)
      }
      showScene(kk) {
        var Rk;
        this.sceneShown = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.showScene(kk)
      }
      setParked(kk) {
        var Rk;
        this.parked = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setParked(kk)
      }
      setStill(kk) {
        var Rk;
        this.still = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setStill(kk)
      }
      setOrbit(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var Rk;
        await this.ready, await (null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.untilDrawn(kk))
      }
      drawWaitState() {
        var kk, Rk, jk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (Rk = (jk = this.opened).drawWaitState) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, Rk, jk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk || null === (jk = Rk.cantDraw) || void 0 === jk ? void 0 : jk.call(Rk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        this.size = jk, null === (kk = this.opened) || void 0 === kk || kk.resize(...jk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Uk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ck(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ck(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ck(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(kk, Rk) {
        return new yk(this.current().openCharacter(kk, Rk))
      }
    };
    (0, Qk.e)((() => Uk.client()))
  },
  44022: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      reportLowDroppedToClassic: () => Ek,
      reportShaderPackCouldntRun: () => Ak,
      reportShaderPackFailedInGame: () => Ck,
      reportShaderPackSession: () => Gk
    });
    var rk = jk(761),
      Yk = jk(920),
      Qk = jk(2005),
      wk = jk(2421),
      Tk = jk(2015),
      ck = jk(41976),
      yk = jk(1245),
      Uk = jk(5713);

    function Ak(kk) {
      (0, wk.reportClientError)("matchmake_failed", kk, rk.k[rk.k.SHADER_PACK])
    }

    function Ck() {
      Ak("shaderPack:failedToCompile"), Uk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: Rk
          } = await jk.e(196).then((() => jk(10138)));
          await Rk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: kk
          } = await Promise.resolve().then((() => jk(5802)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the shader pack preset", kk)
      }))
    }

    function Ek() {
      Ak("shaderPack:lowDroppedToClassic"), Uk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: Rk
          } = await jk.e(196).then((() => jk(10138)));
          await Rk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: kk
          } = await Promise.resolve().then((() => jk(5802)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the Low WebGL2 dropped", kk)
      }))
    }
    async function Gk(kk, Rk) {
      var jk;
      const rk = null === (jk = await Uk.shaderPackPage.preload()) || void 0 === jk ? void 0 : jk.listing,
        wk = (0, ck.d)();
      rk && null !== wk && await Tk.d.reportShaderPackSession(kk, {
        packId: rk.packId,
        sourceHash: rk.sourceHash,
        game: (0, Qk.f)(Rk, Yk.C, "other"),
        playSessionId: wk,
        visitSessionId: (0, yk.getVisitSessionId)()
      })
    }
  },
  12944: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      i: () => wk,
      l: () => Tk,
      m: () => Qk
    });
    let rk = Promise.resolve(),
      Yk = !1;

    function Qk(kk) {
      rk = kk, Yk = !1;
      const Rk = () => {
        rk === kk && (Yk = !1)
      };
      kk.then(Rk, Rk)
    }

    function wk() {
      return rk
    }

    function Tk() {
      Yk = !0
    }

    function ck() {
      return Yk
    }
  },
  41979: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => wk,
      f: () => ck
    });
    var rk = jk(41987);
    let Yk = 0;
    const Qk = new Set;

    function wk(kk) {
      Yk++;
      const Rk = (0, rk.f)(),
        jk = () => {
          if (Rk(), Yk--, 0 === Yk)
            for (const kk of [...Qk]) kk()
        };
      return kk.then(jk, jk), kk
    }

    function Tk() {
      return Yk > 0
    }

    function ck(kk) {
      return new Promise((Rk => {
        let jk = !1;
        const rk = () => {
            jk || (jk = !0, clearTimeout(wk), Qk.delete(rk), setTimeout(Rk, 0))
          },
          wk = setTimeout(rk, kk);
        0 !== Yk ? Qk.add(rk) : rk()
      }))
    }
  },
  38665: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Qk
    });
    const rk = 2;

    function Yk(kk) {
      var Rk;
      return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== Rk ? Rk : "")
    }

    function Qk() {
      return Yk(navigator.connection)
    }

    function wk(kk) {
      return function(kk, Rk, jk) {
        return void 0 !== kk && Yk(kk) && "cellular" !== kk.type && (jk || void 0 !== Rk && Rk > 0 && Rk <= rk)
      }(navigator.connection, navigator.hardwareConcurrency, kk)
    }
  },
  10286: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      d: () => Yk
    });
    let rk = null;

    function Yk(kk) {
      rk = kk
    }

    function Qk(kk) {
      return null !== rk && rk(kk)
    }
  },
  44030: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck,
      h: () => Uk
    });
    var rk = jk(933),
      Yk = jk(2503),
      Qk = jk(1556),
      wk = jk(12896);
    const Tk = [250, 500, 1e3, 2e3, 1250],
      ck = 406;

    function yk(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const {
        code: Rk,
        message: jk
      } = kk, Yk = rk.c.duplicateLobbyNameError;
      return (Rk === Yk.code || Rk === ck) && (jk === Yk.text || jk === Yk.text + rk.j)
    }
    async function Uk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yk.e;
      for (let Yk = 0;; Yk++) {
        let wk;
        (0, Qk.t)(Rk);
        try {
          return await kk()
        } catch (rk) {
          if (wk = Tk[Yk], void 0 === wk || !yk(rk)) throw rk
        }
        await jk(wk, Rk)
      }
    }
    const Ak = new Set([rk.c.duplicateLobbyNameError.code, rk.c.lobbyCantBeCreated.code, rk.c.roomDisposedEarlyError.code, rk.c.roomDisposedLateError.code, rk.c.serverRoomLimitReached.code]);

    function Ck(kk) {
      if (yk(kk)) return !0;
      const Rk = (0, wk.g)(kk);
      return "number" === typeof Rk && Ak.has(Rk)
    }
  },
  12890: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk,
      h: () => ck
    });
    var rk = jk(472);

    function Yk(kk) {
      if (!kk.startsWith("{")) return kk;
      let Rk;
      try {
        Rk = JSON.parse(kk)
      } catch {
        return kk
      }
      return function(kk) {
        if (null === (0, rk.Td)(kk)) return !1;
        const {
          params: Rk
        } = kk;
        return void 0 === Rk || "object" === typeof Rk && null !== Rk && Object.values(Rk).every((kk => "string" === typeof kk))
      }(Rk) ? Rk : kk
    }
    var Qk = jk(1528),
      wk = jk(1583);

    function Tk(kk) {
      return (0, Qk.v)(wk.i.get().getCurrentLanguageCode(), kk.translationKey, kk.params)
    }

    function ck(kk) {
      const Rk = Yk(kk);
      return "string" === typeof Rk ? Rk : Tk(Rk)
    }

    function yk(kk) {
      const Rk = Yk(kk);
      return "string" === typeof Rk ? Rk : Tk({
        translationKey: "moderation:kicked",
        params: {
          reason: Tk(Rk)
        }
      })
    }
  },
  41971: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => nk,
      f: () => Kk
    });
    var rk = jk(782),
      Yk = jk(163),
      Qk = jk(1047),
      wk = jk(778),
      Tk = jk(3969),
      ck = jk(472),
      yk = jk(784),
      Uk = jk(2471),
      Ak = jk(1675),
      Ck = jk(6970),
      Ek = jk(117),
      Gk = jk(835),
      Lk = jk(2375),
      Dk = jk(796),
      bk = jk(41976),
      Bk = jk(39),
      Ik = jk(1245),
      dk = jk(2214),
      lk = jk(1052),
      Sk = jk(41620),
      qk = jk(1802);

    function nk() {
      var kk, Rk;
      return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (Rk = navigator.language) && void 0 !== Rk ? Rk : "none"], "en-Gb"]
    }

    function Kk(kk, Rk, jk, Kk, ak) {
      const pk = (0, rk.j)(Rk) ? (0, rk.t)(Rk) : null,
        zk = kk.isLoggedIn() && void 0 !== (0, Yk.b)(Qk.o, Gk.siteUsed) ? (0, lk.h)() : null,
        {
          review: Fk
        } = (0, qk.e)(),
        Hk = {
          cookies: (0, Lk.getAllCookiesForGameNameWithVariation)(Rk),
          isMobile: (0, Ek.isMobile)(),
          isUsingCustomGameTexturePack: null !== pk && ak(pk),
          generalCookies: {
            joinDiscord: !!Bk.k.getItem("DiscordPressed"),
            newGo: Ck.d,
            ...(0, dk.d)(kk.getMetricsCookies()),
            trafficCode: Kk,
            compliance: Ek.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Ek.getBrowserName)(),
            version: (0, Ek.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Ek.getPlatformType)(),
            deviceType: (0, Dk.b)()
          },
          isLoggedIn: kk.isLoggedIn(),
          lobbyName: jk,
          languages: nk(),
          version: wk.d,
          siteUsed: Gk.siteUsed,
          subsiteUsed: Gk.subsiteUsed,
          playSessionId: (0, bk.i)(Rk),
          visitSessionId: (0, Ik.getVisitSessionId)(),
          clientReason: Uk.r.reason,
          budgetBasis: (0, Sk.j)(),
          utcOffsetMinutes: (0, Tk.f)(),
          ...null !== Ak.o && {
            diagClaim: Ak.o.claimId
          },
          ...null !== zk && {
            webGpuLoss: zk
          },
          ...null !== Fk && {
            review: Fk
          }
        };
      return null !== pk && (0, ck.Pc)(pk) ? (Hk.lobbyName = (0, rk.h)(pk, (0, rk.q)(Rk), jk), {
        roomName: `classic_${yk.g}`,
        joinOptions: Hk
      }) : {
        roomName: Rk,
        joinOptions: Hk
      }
    }
  },
  12719: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => Yk
    });
    let rk = null;

    function Yk() {
      rk = performance.now()
    }

    function Qk() {
      return rk
    }
  },
  39026: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => Qk,
      g: () => wk
    });
    var rk = jk(38874);
    let Yk = null;

    function Qk(kk) {
      Yk = null === kk ? null : {
        ...kk
      }
    }

    function wk(kk) {
      return null === Yk ? kk : {
        horizontal: Math.min(kk.horizontal, Yk.horizontal),
        vertical: Math.min(kk.vertical, Yk.vertical)
      }
    }

    function Tk(kk) {
      const [Rk, jk] = (0, rk.d)(kk);
      return null === Yk ? [Rk, jk] : [Math.max(kk[0], Math.min(Rk, Yk.horizontal)), Math.max(kk[1], Math.min(jk, Yk.vertical))]
    }
  },
  7786: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => zk,
      E: () => Bk,
      H: () => wk,
      L: () => Tk,
      M: () => Kk,
      c: () => nk,
      f: () => dk,
      g: () => Hk,
      k: () => Fk,
      n: () => bk,
      r: () => Sk,
      s: () => Ik,
      t: () => lk,
      v: () => ak,
      x: () => pk
    });
    var rk = jk(7795);
    const Yk = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Qk = Yk;

    function wk(kk) {
      Qk = null !== kk && void 0 !== kk ? kk : Yk
    }

    function Tk() {
      return Qk
    }
    const ck = new Set,
      yk = new Set;
    let Uk = -1;
    const Ak = new Set,
      Ck = new Set;
    let Ek = 0,
      Gk = 0;
    const Lk = new Set,
      Dk = new Set;

    function bk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }

    function Bk(kk, Rk) {
      for (const rk of ck) try {
        rk(kk)
      } catch (jk) {
        Rk(jk)
      }
    }

    function Ik(kk) {
      return yk.add(kk), () => {
        yk.delete(kk)
      }
    }

    function dk(kk, Rk) {
      const jk = Uk < 0 ? 0 : kk - Uk;
      Uk = kk;
      for (const Yk of yk) try {
        Yk(jk)
      } catch (rk) {
        Rk(rk)
      }
    }

    function lk(kk) {
      return Ak.add(kk), () => {
        Ak.delete(kk)
      }
    }

    function Sk(kk) {
      return Ck.add(kk), () => {
        Ck.delete(kk)
      }
    }
    let qk = 0;

    function nk(kk) {
      qk += kk
    }

    function Kk() {
      const kk = qk;
      return qk = 0, kk
    }

    function ak(kk) {
      return Lk.add(kk), () => {
        Lk.delete(kk)
      }
    }

    function pk(kk) {
      return Dk.add(kk), () => {
        Dk.delete(kk)
      }
    }

    function zk() {
      Ek = 0, Gk = 0, Uk = -1
    }

    function Fk(kk, Rk) {
      if ("paced" === kk) return Gk += Rk, null;
      if ("drawn" !== kk && "skipped" !== kk) return null;
      const jk = Rk + Gk;
      return Gk = 0, jk
    }

    function Hk(kk, Rk, jk, Yk) {
      const Qk = (0, rk.d)(Rk),
        wk = kk > 0 ? performance.now() : 0;
      for (let rk = 0; rk < kk; rk++)
        for (const kk of Lk) try {
          kk()
        } catch (Tk) {
          Yk(Tk)
        }
      if (kk > 0 && nk(performance.now() - wk), null !== jk) {
        for (const kk of Ak) try {
          kk(jk)
        } catch (Tk) {
          Yk(Tk)
        }
        Ek += jk
      }
      if ("drawn" === Rk) {
        const kk = Ek;
        Ek = 0;
        for (const Rk of Ck) try {
          Rk(kk)
        } catch (Tk) {
          Yk(Tk)
        }
      }
      for (const rk of Dk) try {
        rk(kk, Qk)
      } catch (Tk) {
        Yk(Tk)
      }
    }
  },
  43926: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    var rk = jk(43929),
      Yk = jk(42346);

    function Qk(kk) {
      return {
        current: () => kk,
        watch: () => () => {}
      }
    }

    function wk() {}
    const Tk = Object.freeze([0, 0, 0]),
      ck = {
        states: {
          health: Qk({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Qk({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Qk({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Qk({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Qk({}),
          creativeVisibility: Qk({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Qk(null),
          heldItemAim: Qk({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Qk(!1),
          gliderBoostFuel: Qk(0),
          flight: Qk({
            canFly: !1,
            flying: !1
          }),
          crafting: Qk({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Qk({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Qk({}),
          fullInventory: Qk(!1),
          crosshairTarget: Qk({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Qk(!0),
          freeCamera: Qk({
            allowed: !1,
            movesFly: !1
          }),
          replay: Qk(null),
          replayEdits: Qk(null),
          replayRecorder: Qk(Yk.c),
          replayVideoExporting: Qk(!1)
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
          selectHotbarSlot: wk,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: wk,
          setInventoryOpen: wk,
          changeIronChestPasskey: wk,
          dragReplayCamera: wk,
          applyTemporaryThirdPerson: wk,
          holdEmoteWheel: wk,
          recordFlyingMiddleText: wk,
          focusCrafting: wk,
          craftRecipe: () => ({
            RA: 0,
            uT: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: wk,
          setShopOpen: wk,
          buyShopItem: wk,
          saveBedwarsQuickBuy: wk,
          setLobbyPromoShown: wk,
          lobbyManage: wk,
          sendChatMessage: () => !1,
          ignorePlayer: wk,
          reportPlayer: wk,
          reportWorldCodeChat: wk,
          requestDiscordReportKey: wk,
          reportLobbyOrGame: wk,
          playEmote: wk,
          updateMyCosmetic: wk,
          writeOnBoard: wk,
          writeBook: wk,
          writeNameTag: wk,
          setCustomLobbyBlock: wk,
          openIronChest: wk,
          sendCodeCollab: wk,
          clickCodeBlock: wk,
          bindCustomButtonKeys: wk,
          pressCustomButton: wk,
          moveReplayFreecam: wk,
          holdReplayFreecamVertical: wk,
          respawn: wk,
          wakeUp: wk,
          requestLeaderboard: wk,
          completeTask: wk,
          setServerCookie: wk,
          achievementRequest: wk,
          answerUiRequest: wk,
          chooseRewardedAd: wk,
          answerCreatorPurchase: wk,
          setCameraZoom: wk,
          setFreeCameraMovesFly: wk,
          setBlockHighlight: wk,
          setCrosshairInteractPrompt: wk,
          setLookSensitivity: wk,
          replayAction: wk,
          setReplayPlaying: wk,
          seekReplay: wk,
          setReplayCameraMode: wk,
          syncReplayCameraMode: wk,
          setReplayCameraKeyframe: wk,
          moveReplayCameraKeyframe: wk,
          deleteReplayCameraKeyframes: wk,
          setReplayPlaybackMark: wk,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: wk,
          exportReplayVideo: wk,
          toggleRecording: wk,
          saveClip: wk,
          setRecorderPrefs: wk,
          setReplayViewerOpen: wk
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => rk.c,
          worldCodeAiGameState: () => rk.g
        },
        lookups: {
          localPos: () => Tk,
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
  7813: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      c: () => Qk,
      d: () => wk,
      e: () => rk,
      i: () => Tk
    });
    const rk = {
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
      Yk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Qk = {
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
      wk = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Tk = [16]
  },
  43941: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => Qk,
      e: () => Yk
    });
    let rk = null;

    function Yk(kk) {
      rk = kk
    }

    function Qk(kk) {
      rk === kk && (rk = null)
    }

    function wk() {
      var kk;
      null === (kk = rk) || void 0 === kk || kk()
    }
  },
  43772: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(4281),
      Yk = jk(4290);

    function Qk() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function wk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qk;
      (0, Yk.t)(rk.j.PointerLock, rk.m.Releasing, 0, 0, 0), kk()
    }
  },
  42216: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ek,
      c: () => Ck,
      e: () => Lk,
      f: () => dk,
      g: () => Ak
    });
    var rk = jk(21),
      Yk = jk(4281),
      Qk = jk(4290),
      wk = jk(4292),
      Tk = jk(4435),
      ck = jk(29);
    let yk = !1;
    const Uk = [0, 0];

    function Ak(kk, Rk) {
      if (yk = 0 !== kk || 0 !== Rk, (0, wk.b)() && yk) return !1;
      const jk = (0, Qk.t)(Yk.j.Joystick, 0, kk, Rk, 0);
      return jk && (Uk[0] = kk, Uk[1] = Rk), jk
    }

    function Ck() {
      return yk
    }
    const Ek = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Gk(kk) {
      return kk.classList.contains("TouchKeyHit") && Dk() ? null : kk.firstElementChild
    }

    function Lk(kk) {
      return kk.classList.contains("TouchKeyHit") && !kk.classList.contains("CanvasZone") ? {
        whole: !Dk(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: bk(Gk(kk))
      }
    }

    function Dk() {
      return document.documentElement.classList.contains(Tk.p)
    }

    function bk(kk) {
      return !(kk instanceof HTMLElement) || kk.offsetWidth <= 0 || kk.offsetHeight <= 0 ? null : {
        width: kk.offsetWidth,
        height: kk.offsetHeight
      }
    }

    function Bk(kk, Rk) {
      const jk = kk => Math.min(65535, Math.round(4 * kk));
      return (jk(kk) | jk(Rk) << 16) >>> 0
    }

    function Ik(kk) {
      return {
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2,
        radius: Math.min(kk.width, kk.height) / 2
      }
    }
    const dk = new class {
      constructor(kk) {
        this.write = kk, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Rk ? this.elements.set(kk, {
          element: Rk,
          hidden: jk
        }) : this.elements.delete(kk), this.measureOne(kk)
      }
      measure() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = kk.left, this.canvasTop = kk.top;
        for (const Rk of this.elements.keys()) this.measureOne(Rk)
      }
      hitZone(kk, Rk) {
        let jk = null,
          rk = 1;
        for (const Yk of this.elements.keys()) {
          const Qk = this.shown(Yk);
          if (!Qk) continue;
          const {
            rect: wk,
            element: Tk
          } = Qk, ck = Ik(wk), yk = Math.max(0, wk.width / 2 - ck.radius), Uk = Math.max(0, wk.height / 2 - ck.radius), Ak = Math.max(0, Math.abs(kk - ck.x) - yk), Ck = Math.max(0, Math.abs(Rk - ck.y) - Uk), Ek = Tk.firstElementChild;
          let Lk = Math.hypot(Ak, Ck) / ck.radius;
          const Dk = bk(Gk(Tk));
          Dk && (Lk = Math.min(Lk, Math.max(2 * Math.abs(kk - ck.x) / Dk.width, 2 * Math.abs(Rk - ck.y) / Dk.height))), Lk < rk && (jk = {
            code: Yk,
            element: Tk,
            key: Ek,
            ...ck
          }, rk = Lk)
        }
        return jk
      }
      measureOne(kk) {
        const Rk = this.shown(kk);
        if (!Rk) return void this.write(Yk.j.TouchZone, kk, 0, 0, 0);
        const {
          rect: jk,
          element: rk
        } = Rk, Qk = Ik(jk);
        this.write(Yk.j.TouchZone, kk, Qk.x - this.canvasLeft, Qk.y - this.canvasTop, Bk(jk.width, jk.height));
        const wk = bk(Gk(rk));
        this.write(Yk.j.TouchZone, 256 | kk, 0, 0, wk ? Bk(wk.width, wk.height) : 0)
      }
      shown(kk) {
        const Rk = this.elements.get(kk),
          jk = rk.c.get("worldPanelHud");
        if (!Rk || Rk.hidden || "none" === jk) return null;
        const Yk = Rk.element.getBoundingClientRect();
        return Yk.width <= 0 || Yk.height <= 0 ? null : {
          rect: Yk,
          element: Rk.element
        }
      }
    }(Qk.t);
    (0, ck.p)(Tk.i, (() => {
      dk.measure()
    }))
  },
  7683: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => wk,
      e: () => yk
    });
    var rk = jk(4281),
      Yk = jk(4290);
    const Qk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function wk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Qk.has(kk.type))
    }

    function Tk(kk) {
      let Rk = null;
      const jk = jk => {
          const Yk = wk(jk);
          Yk !== Rk && (Rk = Yk, kk(rk.j.UiCapture, rk.w.Keyboard, 0, 0, Yk ? rk.w.Keyboard : 0))
        },
        Yk = kk => {
          jk(kk.target)
        },
        Qk = kk => {
          jk(kk.relatedTarget)
        },
        Tk = () => {
          jk(document.activeElement)
        },
        ck = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Yk, ck), document.addEventListener("focusout", Qk, ck), document.addEventListener("keydown", Tk, ck), jk(document.activeElement), () => {
        document.removeEventListener("focusin", Yk, ck), document.removeEventListener("focusout", Qk, ck), document.removeEventListener("keydown", Tk, ck)
      }
    }
    const ck = new Map;

    function yk(kk, Rk) {
      var jk;
      let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ck.set(rk, (null !== (jk = ck.get(rk)) && void 0 !== jk ? jk : 0) & ~kk | Rk & kk);
      let Qk = 0;
      for (const Yk of ck.values()) Qk |= Yk;
      return (0, Yk.z)(kk, Qk & kk)
    }
  },
  44039: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => bk,
      f: () => Bk
    });
    var rk = jk(44044),
      Yk = jk(2352),
      Qk = jk(933),
      wk = jk(2324),
      Tk = jk(2462),
      ck = jk(1543),
      yk = jk(835),
      Uk = jk(1463);
    async function Ak(kk, Rk) {
      const {
        "3PSIDMCPP": jk
      } = await (0, Uk.postJsonWithMetricsCookiesAndJsonResponse)(`${ck.clientSideServerUrls.indexUrl}/index/app-attestation`, Rk, {
        retries: 0
      }, kk.getMetricsCookies());
      kk.setAppAttestedAuthJwt(jk)
    }
    async function Ck(kk) {
      if ("mobileAndroid" === yk.siteUsed && await async function(kk) {
          try {
            return await Ak(kk, {
              trafficCode: await kk.getTrafficCode()
            }), !0
          } catch (Rk) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Rk), !1
          }
        }(kk)) return !0;
      try {
        const {
          token: Rk
        } = await (0, Tk.c)();
        return await Ak(kk, {
          appCheckToken: Rk
        }), !0
      } catch (Rk) {
        return Rk instanceof Yk.e && "failed" === Rk.code ? (console.warn("The app couldn't get an App Check token:", Rk), kk.markAppAttestationTried()) : console.error("Failed to attest the app:", Rk), !1
      }
    }
    async function Ek(kk, Rk) {
      return function(kk) {
        return "object" === typeof kk && null !== kk && kk.code === Qk.c.VpnIp.code
      }(Rk) && function(kk) {
        return wk.appBridge.supports("appCheck") && kk.isLoggedIn() && !kk.hasTriedAppAttestation()
      }(kk) && await Ck(kk)
    }
    var Gk = jk(41971),
      Lk = jk(41548),
      Dk = jk(41720);
    const bk = rk.b.timeForPlayerToConnect - 1e4;
    async function Bk(kk, Rk, jk, rk) {
      let Yk;
      try {
        Yk = await kk.getTrafficCode()
      } catch (Uk) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Uk), new Dk.y(Uk)
      }
      const {
        gameNameWithVariation: Qk,
        lobbyName: wk
      } = Rk, Tk = () => {
        const Rk = (0, Gk.f)(kk, Qk, wk, Yk, (kk => {
          var Rk;
          return null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.isUsingCustomGameTexturePack(kk)) && void 0 !== Rk && Rk
        }));
        Rk.joinOptions.wasmClient = !0;
        const Tk = (0, Lk.K)();
        return null !== Tk && (Rk.joinOptions.renderBackend = Tk), Rk.joinOptions.joinAdHold = rk, Rk
      }, {
        roomName: ck,
        joinOptions: yk
      } = Tk();
      return {
        endpoint: Rk.endpoint,
        roomName: ck,
        joinOptions: yk,
        session: {
          gameNameWithVariation: Qk,
          lobbyName: wk,
          playerDbId: kk.whamm
        },
        optionsAfterRefusal: async Rk => await Ek(kk, Rk) ? Tk().joinOptions : null
      }
    }
  },
  44177: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Gk,
      h: () => Ck,
      k: () => Ak,
      l: () => Ek
    });
    var rk = jk(6014),
      Yk = jk(39026),
      Qk = jk(5991),
      wk = jk(44088),
      Tk = jk(41768);
    let ck = null,
      yk = null,
      Uk = null;

    function Ak(kk) {
      ck = kk, yk = null
    }

    function Ck() {
      var kk, Rk;
      return null !== (kk = null === (Rk = ck) || void 0 === Rk ? void 0 : Rk.footprint()) && void 0 !== kk ? kk : null
    }

    function Ek() {
      var kk;
      ck = null, yk = null, null === (kk = Uk) || void 0 === kk || kk.sessionStopped()
    }

    function Gk() {
      return Uk ??= new Tk.e((0, Qk.k)(), {
        gc: () => {
          const kk = (0, rk.b)();
          return null === kk ? null : {
            full30s: kk.fullGcs30s(),
            high: null !== kk.highEpisode()
          }
        },
        resetBaseline: () => {
          yk = null
        },
        markBaseline: () => {
          yk ??= Ck()
        },
        headroomBytes: () => {
          const kk = Ck();
          return null === kk || null === yk ? null : yk + (0, Qk.i)() - kk
        },
        sheds: () => {
          var kk, Rk;
          return null !== (kk = null === (Rk = ck) || void 0 === Rk ? void 0 : Rk.sheds()) && void 0 !== kk ? kk : 0
        },
        reachable: Yk.g
      }, {
        now: () => performance.now(),
        after: (kk, Rk) => {
          const jk = setTimeout(Rk, kk);
          return () => {
            clearTimeout(jk)
          }
        }
      }, (() => {
        const kk = (0, wk.g)();
        null !== kk && (0, wk.o)(kk)
      }), (kk => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${kk}`)
      })), Uk
    }
  },
  8059: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return wk(kk, Rk)
    }

    function Yk(kk, Rk) {
      return wk(Qk(kk), Qk(Rk))
    }

    function Qk(kk) {
      var Rk, jk, rk, Yk, Qk;
      return {
        textureOverrides: null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {},
        modelOverrides: null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {},
        skyBoxes: null !== (rk = kk.skyBoxes) && void 0 !== rk ? rk : {},
        customCss: null !== (Yk = kk.customCss) && void 0 !== Yk ? Yk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Qk = kk.animations) && void 0 !== Qk ? Qk : {}
      }
    }

    function wk(kk, Rk) {
      if (kk === Rk) return !0;
      if ("object" !== typeof kk || "object" !== typeof Rk || null === kk || null === Rk || Array.isArray(kk) !== Array.isArray(Rk)) return !1;
      const jk = kk,
        rk = Rk,
        Yk = Object.keys(jk);
      return Yk.length === Object.keys(rk).length && Yk.every((kk => Object.prototype.hasOwnProperty.call(rk, kk) && wk(jk[kk], rk[kk])))
    }
    jk.d(Rk, {
      b: () => Yk,
      c: () => rk
    })
  },
  44085: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Sk,
      h: () => dk,
      k: () => Lk,
      o: () => Gk
    });
    var rk = jk(2503),
      Yk = jk(1556),
      Qk = jk(44030),
      wk = jk(9562),
      Tk = jk(41736),
      ck = jk(41720);
    const yk = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Uk = 3,
      Ak = [500, 1500];

    function Ck(kk) {
      const Rk = new URL(kk);
      return {
        secure: "https:" === Rk.protocol || "wss:" === Rk.protocol,
        host: Rk.host,
        pathname: Rk.pathname.replace(/\/+$/, ""),
        search: Rk.searchParams.toString()
      }
    }

    function Ek(kk, Rk, jk) {
      const {
        secure: rk,
        host: Yk,
        pathname: Qk,
        search: wk
      } = Ck(kk);
      return `${rk?"https":"http"}://${Yk}${Qk}/matchmake/${Rk}/${encodeURIComponent(jk)}${wk?`?${wk}`:""}`
    }

    function Gk(kk, Rk) {
      var jk;
      const rk = null !== (jk = Rk.protocol) && void 0 !== jk ? jk : "ws";
      if ("ws" !== rk) throw new Error(`seat reservation asks for the ${rk} transport`);
      const {
        secure: Yk,
        host: Qk,
        pathname: wk,
        search: Tk
      } = Ck(kk), ck = new URLSearchParams(Tk);
      ck.append("sessionId", Rk.sessionId), Rk.reconnectionToken && ck.append("reconnectionToken", Rk.reconnectionToken);
      return `${Yk?"wss":"ws"}://${Rk.room.publicAddress||`${Qk}${wk}`}/${Rk.room.processId}/${Rk.room.roomId}?${ck.toString()}`
    }
    async function Lk(kk, Rk, jk) {
      var Tk;
      let yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ck = null !== (Tk = yk.sleep) && void 0 !== Tk ? Tk : rk.e,
        Gk = new Yk.e(yk.signal),
        Lk = new wk.c((() => {
          (0, Yk.m)(Gk.controller, new wk.e("seat"))
        })),
        {
          signal: Ik
        } = Gk;
      try {
        const rk = await (0, Qk.h)((() => async function(kk, Rk, jk, rk) {
          var Qk;
          const {
            signal: wk,
            sleep: Tk
          } = rk, yk = Ek(kk, "joinOrCreate", Rk), Ck = JSON.stringify(jk);
          let Gk = null;
          for (let Ek = 0; Ek < Uk; Ek++) {
            var Lk;
            if (Ek > 0) await Tk(null !== (Lk = Ak[Ek - 1]) && void 0 !== Lk ? Lk : 1500, wk);
            let kk;
            (0, Yk.t)(wk);
            try {
              kk = await bk(yk, Ck, rk)
            } catch (Ik) {
              (0, Yk.t)(wk), Gk = Dk(Ik);
              continue
            }
            const {
              response: Rk,
              answer: jk,
              refusal: Qk,
              lost: Uk
            } = kk;
            if (null === Uk) {
              if (null !== Qk) throw Bk(Qk, jk);
              if (Rk.ok && null !== jk && qk(jk)) return jk;
              Gk = new ck.u(`seat request answered HTTP ${Rk.status}${null===jk?" without JSON":" without a seat"}`, !1, void 0, Rk.status)
            } else Gk = Dk(Uk.error)
          }
          throw null !== (Qk = Gk) && void 0 !== Qk ? Qk : new ck.u("seat request made no attempt", !1)
        }(kk, Rk, jk, {
          ...yk,
          signal: Ik,
          sleep: Ck
        })), Ik, Ck);
        return Lk.answered(), rk
      } finally {
        Lk.stop(), Gk.unfollow()
      }
    }

    function Dk(kk) {
      return new ck.u(kk instanceof Error ? kk.message : String(kk), !0, kk)
    }
    async function bk(kk, Rk, jk) {
      var rk;
      const {
        signal: Qk
      } = jk, wk = null !== (rk = jk.fetch) && void 0 !== rk ? rk : fetch, Tk = await wk(kk, {
        method: "POST",
        headers: {
          ...yk,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Rk,
        credentials: "include",
        signal: Qk
      }), {
        answer: ck,
        lost: Uk
      } = await async function(kk) {
        try {
          const Rk = await kk.json();
          return {
            answer: "object" === typeof Rk && null !== Rk ? Rk : null,
            lost: null
          }
        } catch (Rk) {
          return {
            answer: null,
            lost: Rk instanceof SyntaxError ? null : {
              error: Rk
            }
          }
        }
      }(Tk), Ak = null !== ck && "string" === typeof ck.error ? ck.error : null;
      var Ck;
      null !== Ak && (null === (Ck = jk.onRefusal) || void 0 === Ck || Ck.call(jk));
      return (0, Yk.t)(Qk), {
        response: Tk,
        answer: ck,
        refusal: Ak,
        lost: Uk
      }
    }

    function Bk(kk, Rk) {
      return new ck.l(kk, "number" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.code) ? Rk.code : 0, (0, Tk.l)(kk).text)
    }
    class Ik extends Error {
      constructor(kk, Rk) {
        super(kk), this.code = Rk, this.name = "SeatHttpError"
      }
    }
    async function dk(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Yk,
        answer: Qk,
        refusal: wk,
        lost: Tk
      } = await bk(Ek(kk, "reconnect", Rk), JSON.stringify({
        reconnectionToken: jk
      }), rk);
      if (null !== Tk) throw Tk.error;
      if (!Yk.ok) {
        const kk = null !== Qk && "number" === typeof Qk.code && 0 !== Qk.code ? Qk.code : Yk.status;
        throw new Ik(`the seat's reconnect was refused: ${null!==wk&&void 0!==wk?wk:`HTTP ${Yk.status}`}`, kk)
      }
      if (null !== wk) throw Bk(wk, Qk);
      if (null === Qk || !qk(Qk)) throw new Error("the seat's reconnect answered " + (null === Qk ? "without JSON" : "without a seat"));
      return {
        ...Qk,
        reconnectionToken: jk
      }
    }
    const lk = 10;

    function Sk(kk) {
      if (kk.byteLength < 2 || kk[0] !== lk) return null;
      const Rk = 2 + kk[1];
      return Rk > kk.byteLength ? null : (new TextDecoder).decode(kk.subarray(2, Rk))
    }

    function qk(kk) {
      const Rk = kk.room;
      return "string" === typeof kk.sessionId && "object" === typeof Rk && null !== Rk && "string" === typeof Rk.roomId && "string" === typeof Rk.processId && "string" === typeof Rk.name
    }
  },
  8056: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Tk
    });
    var rk = jk(3046),
      Yk = jk(8059);
    let Qk = null;

    function wk(kk) {
      Qk = {
        pack: kk.metaData.id === rk.e ? null : kk
      }
    }

    function Tk(kk) {
      return !(null === Qk || !(0, Yk.c)(Qk.pack, kk)) && (Qk = null, !0)
    }
  },
  41415: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk
    });
    const rk = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38841: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      c: () => rk
    });
    const rk = "bloxd-wasm-joined",
      Yk = "bloxd-wasm-first-view"
  },
  44012: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      followPageUiPack: () => WE,
      loadGameAheadOfCode: () => pA,
      packForGame: () => eE,
      playWasmGame: () => UG,
      prefetchWasmPreviews: () => BA,
      setGamePackConfirm: () => vC,
      startWasmPlay: () => jG,
      startWasmPreviews: () => bA
    });
    var rk = jk(933),
      Yk = jk(1576),
      Qk = jk(761),
      wk = jk(44017),
      Tk = jk(2604),
      ck = jk(29),
      yk = jk(6965),
      Uk = jk(7351),
      Ak = jk(1787),
      Ck = jk(2357),
      Ek = jk(1802),
      Gk = jk(39320),
      Lk = jk(1663),
      Dk = jk(12944),
      bk = jk(920),
      Bk = jk(1671),
      Ik = jk(5874),
      dk = jk(2493),
      lk = jk(5902);
    let Sk = null,
      qk = null,
      nk = null,
      Kk = !1,
      ak = "previews",
      pk = null,
      zk = !1,
      Fk = 0,
      Hk = null,
      Zk = 0;

    function tk(kk) {
      ak = kk
    }

    function Xk(kk) {
      var Rk;
      const jk = kk instanceof Error ? kk.name : null;
      return null !== (Rk = bk.f.find((kk => kk === jk))) && void 0 !== Rk ? Rk : "other"
    }

    function xk() {
      Sk ??= performance.now()
    }

    function Jk() {
      Nk(null === pk || "ok" === pk ? "stopped" : pk)
    }

    function Nk(kk) {
      var Rk;
      const jk = Hk;
      if (null === jk) return;
      Hk = null;
      const rk = performance.now();
      (0, Bk.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (Rk = qk) && void 0 !== Rk ? Rk : jk) - jk)),
        bootMs: Math.round(rk - jk),
        recycles: Fk
      }, {
        outcome: kk,
        deviceMemory: (0, Ik.n)()
      })
    }

    function vk(kk) {
      qk ??= performance.now(), pk = kk, Zk > 0 && fk()
    }

    function fk() {
      null !== qk && null !== pk && (0, Lk.Q)("wasm_loaded", qk, `${pk}:${(0,Ik.n)()}`)
    }
    const ik = {
      ready: () => {
        dk.e.markAdmissionAwaited()
      },
      adEnded: () => {
        dk.e.markJoinAdEnded()
      },
      admitted: () => {
        dk.e.markAdmitted()
      }
    };
    var Vk = jk(44022),
      sk = jk(460),
      uk = jk(835),
      Pk = jk(39);
    var mk = jk(41976),
      hk = jk(2015),
      gk = jk(44030),
      ek = jk(12896),
      Wk = jk(9562),
      Ok = jk(42742),
      Mk = jk(7786),
      kR = jk(41718),
      RR = jk(43926),
      jR = jk(43867);
    const rR = {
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
        answerCreatorPurchase: !0,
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
        setLobbyPromoShown: !0,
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

    function YR(kk) {
      const Rk = {
        ...RR.c[kk]
      };
      for (const jk of Object.keys(rR[kk])) delete Rk[jk];
      return Rk
    }

    function QR() {
      var kk, Rk;
      return null === (kk = null === (Rk = (0, kR.i)()) || void 0 === Rk ? void 0 : Rk.localPlayerAlive()) || void 0 === kk || kk
    }

    function wR() {
      var kk, Rk;
      return null !== (kk = null === (Rk = (0, kR.i)()) || void 0 === Rk ? void 0 : Rk.localDeaths()) && void 0 !== kk ? kk : null
    }
    const TR = {
        current: QR,
        watch: kk => {
          let Rk = QR(),
            jk = wR();
          return (0, Mk.v)((() => {
            const rk = QR(),
              Yk = wR(),
              Qk = null !== Yk && null !== jk && Yk !== jk;
            jk = Yk, Qk ? (Rk || kk(!0), kk(!1), rk && kk(!0), Rk = rk) : rk !== Rk && (Rk = rk, kk(rk))
          }))
        }
      },
      cR = {
        states: {
          ...YR("states"),
          localPlayerAlive: TR
        },
        events: {
          ...YR("events"),
          localPlayerAliveSet: {
            watch: TR.watch
          }
        },
        commands: {
          ...YR("commands"),
          respawn: () => {
            var kk;
            null === (kk = (0, kR.i)()) || void 0 === kk || kk.respawn()
          },
          playEmote: kk => {
            var Rk;
            null === (Rk = (0, kR.i)()) || void 0 === Rk || Rk.send(jR.c.PlayEmote, (0, jR.C)({
              UA: kk
            }))
          },
          applyTemporaryThirdPerson: kk => {
            var Rk;
            let {
              durationMs: jk
            } = kk;
            null === (Rk = (0, kR.i)()) || void 0 === Rk || Rk.thirdPersonFor(jk)
          },
          bindCustomButtonKeys: kk => {
            var Rk;
            null === (Rk = (0, kR.i)()) || void 0 === Rk || Rk.bindCustomButtonKeys(kk)
          },
          pressCustomButton: kk => {
            var Rk;
            let {
              id: jk,
              down: rk
            } = kk;
            null === (Rk = (0, kR.i)()) || void 0 === Rk || Rk.pressCustomButton(jk, rk)
          },
          setLookSensitivity: () => {},
          wakeUp: kk => {
            const Rk = (0, jR.M)({
                pU: kk
              }),
              jk = () => {
                const kk = (0, kR.i)();
                return !(null !== kk && void 0 !== kk && kk.isSessionLive) || kk.send(jR.c.StopSleeping, Rk)
              };
            if (!jk()) {
              const kk = (0, Mk.v)((() => {
                jk() && kk()
              }))
            }
          },
          setCameraZoom: kk => {
            var Rk;
            null === (Rk = (0, kR.i)()) || void 0 === Rk || Rk.setCameraZoom(kk)
          }
        },
        queries: YR("queries"),
        lookups: {
          ...YR("lookups"),
          cameraZoom: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = (0, kR.i)()) || void 0 === Rk ? void 0 : Rk.cameraZoom()) && void 0 !== kk ? kk : 0
          }
        }
      };
    var yR = jk(41736),
      UR = jk(7300),
      AR = jk(41720),
      CR = jk(41728),
      ER = jk(44039),
      GR = jk(1586),
      LR = jk(132),
      DR = jk(6970),
      bR = jk(3406),
      BR = jk(1502);
    const IR = {
      ew: () => (0, GR.h)(),
      inbuiltOverwritten: () => DR.g,
      reflectApplyHit: () => BR.b,
      definerHit: () => LR.currentUrl.c,
      emitReplaced: () => (0, ck.e)(),
      confirmMesh: () => (0, bR.b)(),
      confirmMeshHitStack: () => (0, bR.c)()
    };
    var dR = jk(41743),
      lR = jk(44051);
    var SR = jk(21),
      qR = jk(2613),
      nR = jk(2584),
      KR = jk(2668),
      aR = jk(1528),
      pR = jk(1583),
      zR = jk(41530);

    function FR() {
      return pR.i.get().getCurrentLanguageCode()
    }

    function HR(kk) {
      const Rk = () => {
        kk({
          translate: (kk, Rk) => (0, aR.t)(FR(), kk, Rk),
          keyBindingText: kk => {
            const Rk = (0, nR.s)(kk, SR.c.get("isTouchScreen"));
            return null !== Rk ? (0, aR.v)(FR(), Rk.translationKey, Rk.params) : (0, nR.n)((0, nR.o)(kk))
          },
          socialBadge: KR.d,
          hiddenNames: qR.e.shown,
          loadsFontRest: (0, zR.b)(FR())
        })
      };
      let jk = !1;
      const rk = () => {
        const kk = FR();
        (0, aR.l)(kk).then((() => {
          jk || kk !== FR() || Rk()
        }))
      };
      let Yk = (0, KR.g)();
      Rk(), rk();
      const Qk = [(0, pR.k)((() => {
        Rk(), rk()
      })), (0, ck.p)("customBindingsChanged", Rk), (0, ck.p)("appManagerUpdated|isTouchScreen", Rk), (0, KR.b)((() => {
        const kk = (0, KR.g)();
        kk !== Yk && (Yk = kk, Rk())
      })), qR.e.subscribe(Rk)];
      return () => {
        jk = !0;
        for (const kk of Qk) kk()
      }
    }
    var ZR = jk(1537),
      oR = jk(43772),
      tR = jk(41796);
    const XR = {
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
      wasmScreens: ZR.wasmScreens
    };
    let xR = null;

    function JR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === xR ? function(kk) {
        var Rk, jk;
        let rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Yk, Qk] = kk.split(":"), wk = null !== (Rk = null === (jk = XR[Yk]) || void 0 === jk ? void 0 : jk[Qk]) && void 0 !== Rk ? Rk : kk;
        return wk.replace(/\{\{(\w+)\}\}/g, ((kk, Rk) => {
          var jk;
          return null !== (jk = rk[Rk]) && void 0 !== jk ? jk : kk
        }))
      }(kk, Rk) : xR(kk, Rk)
    }

    function NR(kk, Rk) {
      (0, oR.d)();
      const jk = document.createElement("div");
      jk.setAttribute("role", "alertdialog"), jk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const rk = document.createElement("div");
      rk.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Yk = document.createElement("h2");
      Yk.textContent = JR(kk.title);
      const Qk = document.createElement("p");
      if (Qk.textContent = JR(kk.help, kk.helpValues), Qk.style.whiteSpace = "pre-line", rk.append(Yk, Qk), kk.discordLink) {
        const kk = document.createElement("a");
        kk.href = tR.d, kk.target = "_blank", kk.rel = "noreferrer", kk.style.color = "#8ab4ff", kk.textContent = JR("wasmScreens:reportOnDiscord"), rk.append(kk)
      }
      const wk = document.createElement("div");
      return wk.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", rk.append(wk), jk.append(rk), document.body.append(jk), new Promise((rk => {
        const Yk = kk => {
            null === Rk || void 0 === Rk || Rk.removeEventListener("abort", Qk), jk.remove(), rk(kk)
          },
          Qk = () => {
            Yk(!1)
          };
        null === Rk || void 0 === Rk || Rk.addEventListener("abort", Qk, {
          once: !0
        });
        const Tk = (kk, Rk) => {
          const jk = document.createElement("button");
          jk.textContent = JR(kk), jk.style.cssText = "padding:0.5rem 1.25rem;font:inherit", jk.addEventListener("click", (() => {
            Yk(Rk)
          })), wk.append(jk)
        };
        null !== kk.cancel && Tk(kk.cancel, !1), Tk(kk.confirm, !0)
      }))
    }
    var vR = jk(12890),
      fR = jk(778),
      iR = jk(782),
      VR = jk(2640),
      sR = jk(3369),
      uR = jk(44005),
      PR = jk(3373);
    const mR = ["none", "idle", "now"];

    function hR() {
      const kk = () => (0, sR.u)();
      return {
        memoryBytes: () => (0, sR.o)().buffer.byteLength,
        reserveUpFront: Rk => kk().qC(Rk),
        reserveAhead: Rk => kk().lC(Rk),
        setCeiling: Rk => {
          kk().nC(Rk)
        },
        lowWater: () => mR[kk().dC()] ?? "none",
        stats: () => function(kk) {
          const Rk = new Uint32Array((0, sR.o)().buffer, kk, 17),
            jk = kk => Rk[kk] ?? 0,
            rk = kk => ({
              upFront: jk(kk),
              ahead: jk(kk + 1),
              onDemandInFrame: jk(kk + 2),
              onDemand: jk(kk + 3)
            });
          return {
            memoryBytes: jk(0),
            initialBytes: jk(1),
            liveBytes: jk(2),
            peakLiveBytes: jk(3),
            headroomBytes: jk(4),
            unusedBytes: jk(5),
            ceilingBytes: jk(6),
            reservesRefused: jk(7),
            grows: rk(8),
            grownBytes: rk(12),
            allocationsRefused: jk(16)
          }
        }(kk().KC()),
        takeBallast: () => kk().aC(),
        takePressure: () => kk().pC()
      }
    }
    var gR = jk(7623),
      eR = jk(6052);
    var WR = jk(43951),
      OR = jk(1675),
      MR = jk(2471),
      kj = jk(1678),
      Rj = jk(5925),
      jj = jk(2633),
      rj = jk(3414),
      Yj = jk(41979),
      Qj = jk(41987),
      wj = jk(817);
    var Tj = jk(6304);
    let cj = null;
    var yj = jk(1543),
      Uj = jk(1556),
      Aj = jk(2503),
      Cj = jk(6871),
      Ej = jk(6942),
      Gj = jk(6463),
      Lj = jk(69),
      Dj = jk(1040),
      bj = jk(2473),
      Bj = jk(1032),
      Ij = jk(12719),
      dj = jk(1026),
      lj = jk(44058),
      Sj = jk(7795),
      qj = jk(42371),
      nj = jk(6886);
    const Kj = "webGpuHiddenKillRetry",
      aj = 144e5;
    var pj = jk(44066);

    function zj(kk) {
      let {
        surface: Rk,
        backend: jk
      } = kk;
      const rk = (Yk = Rk.width, Qk = Rk.height, Math.max(0, Yk) * Math.max(0, Qk) * 8);
      var Yk, Qk;
      if ("webgl" !== jk && "webgl1" !== jk) return rk;
      try {
        var wk;
        const kk = Rk,
          rk = "webgl" === jk ? kk.getContext("webgl2") : kk.getContext("webgl");
        null === rk || void 0 === rk || null === (wk = rk.getExtension("WEBGL_lose_context")) || void 0 === wk || wk.loseContext()
      } catch {}
      return rk
    }
    var Fj = jk(6896);

    function Hj(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var jk;
        const rk = Rk(),
          Yk = kk ? rk.getContext("webgl") : rk.getContext("webgl2");
        return null !== Yk && (null === (jk = Yk.getExtension("WEBGL_lose_context")) || void 0 === jk || jk.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Zj = jk(43983),
      oj = jk(38665);
    const tj = (Xj = function(kk) {
      const Rk = new URLSearchParams(kk).get("wasmFill");
      return "any" === Rk || "cores" === Rk ? Rk : null
    }("undefined" === typeof window ? "" : window.location.search), xj = wj.c.wasm_fill_any_cores_v1, null !== Xj ? "any" === Xj : "any_cores" === xj);
    var Xj, xj;
    const Jj = "[bloxd-wasm-client]",
      Nj = [6e4, 12e4];
    let vj, fj = null;

    function ij(kk, Rk) {
      clearTimeout(vj), fj = kk;
      const jk = (kk, rk, Yk) => {
        vj = setTimeout((() => {
          const {
            due: Yk,
            filledBefore: Qk
          } = (0, Zj.c)(), wk = function(kk, Rk, jk) {
            if (!(0, oj.c)(tj)) return "gate";
            const rk = kk.joined();
            return null === rk ? "no-game" : rk !== fj ? "other-game" : kk.halted() ? "halted" : Rk > 0 ? null : jk > 0 ? "filled-before" : "none-listed"
          }(Rk, Yk, Qk);
          if ((0, Bk.logClientMeasurement)("wasm_cache_fill", {
              due: Yk,
              filledBefore: Qk,
              atS: rk / 1e3
            }, {
              result: null !== wk && void 0 !== wk ? wk : "filling"
            }), null === wk) {
            console.info(`${Jj} wasm cache fill: downloading ${Yk} module(s) for the HTTP cache, ${rk/1e3} s after playable`);
            const kk = performance.now();
            return void(0, Zj.f)().then((Rk => {
              let {
                downloaded: jk,
                failed: rk
              } = Rk;
              const Yk = (0, Zj.c)().due,
                Qk = Math.round(performance.now() - kk),
                wk = rk > 0 ? "failed" : Yk > 0 ? "left" : "filled";
              (0, Bk.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: jk,
                failed: rk,
                left: Yk,
                ms: Qk
              }, {
                result: wk
              }), console.info(`${Jj} wasm cache fill ${wk}: ${jk} downloaded, ${rk} failed, ${Yk} still due, ${Qk} ms`)
            }))
          }
          const Tk = "gate" === wk ? void 0 : Nj[kk + 1],
            ck = `${Jj} wasm cache fill skipped: ${wk}, ${rk/1e3} s after playable, ${`${Yk} module(s) due, ${Qk} filled before`}${void 0===Tk?"":"; checking again later"}`;
          "none-listed" === wk || "filled-before" === wk ? console.info(ck) : "gate" !== wk && console.warn(ck), void 0 !== Tk && jk(kk + 1, Tk, Tk - rk)
        }), Yk)
      };
      jk(0, Nj[0], Nj[0])
    }
    var Vj = jk(41659),
      sj = jk(1163);
    const uj = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Pj = jk(44068);
    class mj {
      constructor(kk, Rk, jk) {
        this.showView = kk, this.holdForAd = Rk, this.render = jk
      }
      pointerUnlockRequestsChanged() {
        (0, lj.C)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, lj.r)())
        }]
      }
      setGameViewShown(kk) {
        this.showView(kk)
      }
      setGameView(kk) {
        (0, Pj.j)(kk)
      }
      videoAdHold(kk, Rk) {
        this.holdForAd(kk, Rk)
      }
      gameRender() {
        return this.render()
      }
    }
    class hj {
      leave(kk) {
        ! function(kk) {
          if (null !== (0, Ek.e)().websocketUrl) try {
            (0, Mk.L)().leaveGame(kk)
          } finally {
            (0, Ek.s)({
              websocketUrl: null
            })
          }
        }(kk)
      }
      isReplay() {
        return !1
      }
    }
    class gj {
      constructor(kk) {
        this.workMs = kk
      }
      watchFrameStarts(kk) {
        return (0, Mk.s)(kk)
      }
      watchFrames(kk) {
        return (0, Mk.r)(kk)
      }
      watchTicks(kk) {
        return (0, Mk.v)(kk)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var ej = jk(41807),
      Wj = jk(1807),
      Oj = jk(44075);

    function Mj(kk) {
      return kk >= 0 ? Math.min(1, kk) : 0
    }

    function kr(kk, Rk) {
      const {
        fade: jk
      } = kk;
      return null === jk || Rk - jk.at >= jk.ms ? kk.volume : jk.from + (kk.volume - jk.from) * Math.max(0, (Rk - jk.at) / jk.ms)
    }

    function Rr(kk) {
      const Rk = Object.entries(kk),
        jk = new Uint32Array(Rk.length);
      let rk = 0;
      for (const [wk, [, Tk]] of Rk.entries()) jk[wk] = Tk.length, rk += Tk.length;
      const Yk = new Float64Array(3 * rk);
      let Qk = 0;
      for (const [, wk] of Rk)
        for (const kk of wk) Yk.set(kk, Qk), Qk += 3;
      return {
        blocks: Rk.map((kk => {
          let [Rk] = kk;
          return Rk
        })).join("\0"),
        counts: jk,
        values: Yk
      }
    }
    class jr {
      constructor(kk, Rk) {
        this.core = kk, this.warn = Rk, this.latest = 0
      }
      async feed() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rr;
        const Rk = ++this.latest;
        let jk;
        try {
          jk = await kk()
        } catch (rk) {
          return void(this.core.isStopped || Rk !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", rk))
        }
        Rk === this.latest && (this.core.setBlockColours(jk) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function rr() {
      return Rr((await jk.e(10).then((() => jk(39373)))).averageColors)
    }
    var Yr = jk(7800),
      Qr = jk(7802),
      wr = jk(41673),
      Tr = jk(6272),
      cr = jk(41802),
      yr = jk(41641),
      Ur = jk(774),
      Ar = jk(9827),
      Cr = jk(768),
      Er = jk(472),
      Gr = jk(41574);
    const Lr = [3e4, 12e4, 3e5];
    class Dr extends Error {}
    const br = {
      mobTypes: Ur.p,
      vehicleTypes: Ar.e,
      mobAiStates: Ur.l,
      playerPoses: Cr.p
    };
    var Br = jk(41557),
      Ir = jk(41581),
      dr = jk(41606),
      lr = jk(41668),
      Sr = jk(5868),
      qr = jk(1269),
      nr = jk(10286),
      Kr = jk(44077),
      ar = jk(44081),
      pr = jk(3436),
      zr = jk(1650);
    const Fr = "Reconnecting";
    class Hr {
      constructor(kk) {
        this.hooks = kk, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = kk => {
          kk.persisted || this.leave()
        }, this.controller = new pr.i((Rk => kk.reconnect(Rk)), {
          isSessionLive: () => !this.ended && kk.isLive(),
          onPhaseChanged: kk => {
            this.onPhaseChanged(kk)
          },
          onReconnected: Rk => {
            kk.onReconnected(Rk)
          },
          onGaveUp: Rk => {
            !this.ended && kk.isLive() && kk.onGaveUp(this.sessionBased, Rk)
          }
        })
      }
      onInitialInfo(kk, Rk) {
        this.graceMs = kk, this.sessionBased = Rk
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(kk) {
        this.ended || this.controller.onConnectionLost(kk, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const kk = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Rk = this.controller.heldToken;
        this.end(), kk && "" !== Rk && this.hooks.releaseSeat(Rk)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(kk) {
        const Rk = (0, pr.J)(kk);
        Rk !== this.stopped && (this.stopped = Rk, this.hooks.freeze(Rk));
        const jk = "frozen" === kk || "resuming" === kk && this.frozen;
        jk && !this.frozen ? (0, zr.w)(Fr, {
          overridesPause: !0
        }) : !jk && this.frozen && (0, zr.t)(Fr), this.frozen = jk, this.setListening("connected" !== kk), ck.l.EA(pr.E, jk ? "frozen" : kk)
      }
      setListening(kk) {
        kk !== this.listening && (this.listening = kk, kk ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Zr = jk(7683),
      or = jk(4281);
    const tr = or.w.KeysDisabled | or.w.LookFrozen | or.w.ClicksSuppressed,
      Xr = pr.k;
    var xr = (0, ar.e)("resumingConn");
    class Jr {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = kk, this.now = Rk, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, xr, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Hr({
          reconnect: kk => this.reconnect(kk),
          isLive: () => kk.isLive(),
          onReconnected: Rk => {
            this.landed = Rk, kk.onReconnected(Rk), this.landIfResumed()
          },
          onGaveUp: (Rk, jk) => {
            this.abortAttempt(), kk.onGaveUp(Rk, jk)
          },
          freeze: Rk => {
            kk.Nx(Rk), (0, Zr.e)(tr, Rk ? tr : 0, "reconnectFreeze")
          },
          releaseSeat: kk => {
            this.releaseSeat(kk)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Kr.c)(this, xr)[xr]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(kk) {
        let {
          conn: Rk,
          graceMs: jk,
          sessionBased: rk,
          replayOffer: Yk
        } = kk;
        this.session.onInitialInfo(jk, rk), this.isResuming() && (this.initialInfoConn = Rk, this.initialInfoOffer = Yk, this.landIfResumed())
      }
      onResumeComplete(kk) {
        0 !== kk && (kk === (0, Kr.c)(this, xr)[xr] ? ((0, Kr.c)(this, xr)[xr] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = kk))
      }
      onDropped(kk) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Kr.c)(this, xr)[xr] = 0, this.session.onConnectionLost(kk)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Kr.c)(this, xr)[xr] = 0, this.session.end()
      }
      reconnect(kk) {
        const Rk = this.attempt;
        if (null !== Rk && this.awaitingJoinRoom(Rk)) return Rk.result;
        this.abortAttempt();
        const jk = new AbortController,
          rk = this.drops,
          Yk = {
            attachedAt: null
          },
          Qk = this.shell.reconnect(kk, jk.signal, (() => {
            Yk.attachedAt = this.now()
          })).then((kk => {
            if (this.clearAttempt(wk), this.drops !== rk) throw new Error("the resumed room dropped before its attempt settled");
            return kk
          }), (kk => {
            throw this.clearAttempt(wk), kk
          })),
          wk = {
            abort: jk,
            socket: Yk,
            result: Qk
          };
        return this.attempt = wk, Qk
      }
      clearAttempt(kk) {
        this.attempt === kk && (this.attempt = null)
      }
      abortAttempt() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Rk = this.attempt;
        this.attempt = null, null === Rk || void 0 === Rk || Rk.abort.abort(kk)
      }
      awaitingJoinRoom(kk) {
        const Rk = kk.socket.attachedAt;
        return null !== Rk && this.now() - Rk < Xr
      }
      releaseSeat(kk) {
        const Rk = this.attempt,
          jk = null !== Rk && this.awaitingJoinRoom(Rk);
        this.abortAttempt(new AR.s), jk || this.shell.releaseSeat(kk)
      }
      landIfResumed() {
        const kk = this.landed;
        if (null !== kk && kk.conn === this.initialInfoConn) {
          const Rk = this.initialInfoOffer && this.completedEarlyConn !== kk.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Rk) return void this.session.onResumed();
          (0, Kr.c)(this, xr)[xr] = kk.conn, this.session.onResuming()
        }
      }
    }
    class Nr {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = kk, this.now = Rk, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var kk;
          const Rk = this.now(),
            jk = Rk - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Rk;
          const rk = "visible" === document.visibilityState;
          !rk || jk && this.wasVisible || (this.resumedAt = Rk), this.wasVisible = rk, rk && null !== (kk = uj.serverSilenceExcused) && void 0 !== kk && kk.call(uj) ? this.lastHeardAt = Rk : rk && Rk - this.lastHeardAt > 12e3 && Rk - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Rk(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var vr = jk(44085),
      fr = jk(41625),
      ir = jk(41620),
      Vr = jk(3046),
      sr = jk(2567),
      ur = jk(6703),
      Pr = jk(41650),
      mr = jk(8056);

    function hr(kk) {
      let {
        pack: Rk,
        gameSource: jk
      } = kk;
      if (null !== jk && "" !== jk) return `game:${jk}`;
      if (null === Rk) return "default";
      const {
        id: rk,
        version: Yk
      } = Rk.metaData;
      if (rk !== Vr.r.CUSTOM) return `${rk}@${Yk}`;
      const Qk = [];
      for (const wk of [Rk.textureOverrides, Rk.modelOverrides, Rk.animations])
        for (const [kk, Rk] of Object.entries(null !== wk && void 0 !== wk ? wk : {})) Qk.push(`${kk}:${Rk.length}`);
      return `${rk}:${(0,sr.m)(Qk.join())}`
    }
    var gr = jk(6928),
      er = jk(6282),
      Wr = jk(44088),
      Or = jk(1239),
      Mr = jk(6289),
      kY = jk(117),
      RY = jk(6014),
      jY = jk(5962),
      rY = jk(6005),
      YY = jk(5978),
      QY = jk(39026),
      wY = jk(6715),
      TY = jk(41708),
      cY = jk(41702),
      yY = jk(41713);
    const UY = Qr.V.ChunkRequested | Qr.V.ChunkStored | Qr.V.MeshLanded | Qr.V.PlayerChunk | Qr.V.WorldgenQueued | Qr.V.WorldgenGenerated;
    var AY = jk(6448),
      CY = jk(42577),
      EY = jk(4290),
      GY = jk(2194),
      LY = jk(2293),
      DY = jk(1922),
      bY = jk(5378),
      BY = jk(796),
      IY = jk(871);
    const dY = 5,
      lY = 1e4,
      SY = 150,
      qY = SY + 10;
    let nY, KY = [],
      aY = 0,
      pY = !1;

    function zY(kk, Rk) {
      pY || (pY = !0, document.addEventListener("pointerlockchange", (() => {
        aY++
      })));
      const jk = aY,
        rk = performance.now();
      clearTimeout(nY), nY = setTimeout((() => {
        const Yk = performance.now();
        Yk - rk > 2 * SY || !kk() || ! function(kk) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && aY === kk && !(0, Ck.i)()
        }(jk) || (KY = KY.filter((kk => Yk - kk < lY)), KY.length >= dY || (KY.push(Yk), window.focus(), Rk()))
      }), SY)
    }
    var FY = jk(2378);

    function HY(kk) {
      const Rk = kk instanceof Element && kk !== document.body && kk !== document.documentElement && !(0, LY.m)(kk) && !kk.closest("#root");
      return {
        editable: (0, FY.f)(kk),
        outsideView: Rk
      }
    }
    var ZY = jk(4292),
      oY = jk(7813),
      tY = jk(6451);
    const XY = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((kk => `[role='${kk}']:not([aria-disabled='true'])`))].join(", ");
    class xY {
      constructor(kk) {
        this.ask = kk, this.askTimer = void 0, this.askFrame = 0, this.onPointer = kk => {
          (0, lj.o)() && "mouse" === kk.pointerType && ("pointercancel" === kk.type ? this.end(!1) : "pointerup" !== kk.type && 0 !== kk.buttons || this.end(!0))
        }
      }
      press(kk) {
        this.end(!1);
        const Rk = function(kk) {
          return kk instanceof Element && (null !== kk.closest(XY) || "pointer" === getComputedStyle(kk).cursor)
        }(kk);
        return Rk && (0, lj.L)(!0), Rk
      }
      end(kk) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, lj.o)() && ((0, lj.L)(!1), kk && ((0, tY.e)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var JY = jk(1720),
      NY = jk(44090),
      vY = jk(7201);
    const fY = 1e3 / 72;
    class iY {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(kk, Rk, jk) {
        if (null !== this.fell) return null;
        if (!jk) return this.leftPlay(), null;
        const rk = this.lastMs;
        if (this.lastMs = kk, null === rk) return null;
        const Yk = kk - rk;
        if (!(Yk > 0) || Yk > 5e3) return this.leftPlay(), this.lastMs = kk, null;
        this.started = !0, this.playMs += Yk, this.sinceEnteredMs += Yk, this.windowMs += Yk, this.intervals.push(Yk);
        const Qk = Yk > vY.c,
          wk = "drawn" !== Rk;
        return this.late += Qk ? 1 : 0, this.undrawn += wk ? 1 : 0, this.hitches += Qk || wk ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const kk = this.intervals.length,
          Rk = VY(this.intervals),
          jk = this.late / kk,
          rk = this.undrawn / kk,
          Yk = Rk <= 20 && this.hitches / kk >= .2,
          Qk = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Qk ? (this.badInRow = Yk ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Rk,
          lateShare: jk,
          undrawnShare: rk
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function VY(kk) {
      var Rk;
      const jk = [...kk].sort(((kk, Rk) => kk - Rk));
      return null !== (Rk = jk[jk.length >> 1]) && void 0 !== Rk ? Rk : Number.NaN
    }
    const sY = 1e3,
      uY = {
        look: 1 / 0,
        press: 1 / 0
      };
    let PY = null,
      mY = !1;

    function hY(kk, Rk) {
      if (!mY) return;
      null !== PY && PY[Rk ? "lookStamps" : "pressStamps"]++;
      const jk = Rk ? "look" : "press";
      kk < uY[jk] && (uY[jk] = kk)
    }

    function gY(kk, Rk, jk, rk) {
      if ("mid_frames" !== Rk) return kk;
      const {
        parts: Yk,
        overridden: Qk
      } = (0, YY.o)();
      if (!Yk.has("transfer")) return console.info(`[mid frames] parts ${[...Yk].join(",")||"none"}: no transfer`), kk;
      Qk && console.info(`[mid frames] parts ${[...Yk].join(",")}`);
      const wk = jk ? rk ? function() {
        var kk;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Rk = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Rk || void 0 === Rk || null === (kk = Rk.getExtension("WEBGL_lose_context")) || void 0 === kk || kk.loseContext(), null !== Rk
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== wk ? (console.info(`[mid frames] none this session: ${wk}`), kk) : kk.transferControlToOffscreen()
    }
    class eY {
      constructor() {
        this.element = null
      }
      set(kk) {
        if (kk === (null !== this.element)) return;
        var Rk;
        if (!kk) return null === (Rk = this.element) || void 0 === Rk || Rk.remove(), void(this.element = null);
        const jk = document.createElement("div");
        jk.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(jk), jk.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = jk
      }
    }
    class WY {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = kk, this.sumMs = 0, this.count = 0
      }
      add(kk) {
        this.sumMs += kk, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * kk) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class OY {
      constructor(kk, Rk, jk) {
        var rk, Yk;
        this.arm = kk, this.offscreen = Rk, this.host = jk, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new eY, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, JY.s)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new WY(null === (rk = this.lagSamples) || void 0 === rk ? void 0 : rk.raf), this.lagMid = new WY(null === (Yk = this.lagSamples) || void 0 === Yk ? void 0 : Yk.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new iY, this.drewMid = !1;
        const {
          parts: Qk,
          overridden: wk
        } = (0, YY.o)();
        this.parts = Qk, this.partsOverridden = wk, this.since = performance.now(), mY = !0, uY.look = 1 / 0, uY.press = 1 / 0, null !== this.lagSamples && (PY = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(kk, Rk, jk, rk) {
          window.__bloxdMidFrameLag = () => ({
            arm: kk,
            offscreen: Rk,
            raf: MY(jk.raf),
            mid: MY(jk.mid),
            counts: {
              ...rk
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, PY))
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
      holds(kk, Rk) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && kk && !(0, NY.g)(sY, Rk)
      }
      animationFrame(kk) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(kk - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = kk
      }
      afterAnimationFrame(kk, Rk, jk) {
        const rk = performance.now();
        "drawn" === Rk && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, rk, !0));
        const Yk = this.host.inGame(),
          Qk = this.fallBackWatch.frame(kk, Rk, Yk && !document.hidden);
        if (null !== Qk && this.fallBack(Qk), this.hold.set(this.holds(Yk, rk)), rk - this.since >= 6e4 && this.lA(rk), !this.drawsMids) return;
        const wk = this.intervalMs(),
          Tk = this.skipWhy(Yk, wk, Rk, rk - jk, rk);
        null === Tk ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, kk + wk / 2 - rk))) : this.skip(Tk)
      }
      fallBack(kk) {
        this.clearTimer(),
          function(kk, Rk, jk) {
            (0, Bk.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(kk.playMs / 1e3),
              median_ms: Math.round(10 * kk.medianMs) / 10,
              late_pct: Math.round(100 * kk.lateShare),
              undrawn_pct: Math.round(100 * kk.undrawnShare)
            }, {
              ...jk,
              drew: Rk ? "yes" : "no"
            }), (0, Lk.E)({
              value: Rk ? "midfb_drew" : "midfb_shadow",
              playMs: kk.playMs
            })
          }(kk, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), mY = !1, this.lA(performance.now())
      }
      skipWhy(kk, Rk, jk, rk, Yk) {
        return kk ? document.hidden ? "hidden" : (0, NY.g)(sY, Yk) ? "projected" : Rk >= fY && Rk <= 20 ? "paced" === jk ? "gpu_paced" : Math.max(rk, this.midCostMs) > Rk / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, NY.g)(sY, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const kk = performance.now(),
          Rk = this.host.runMid(kk);
        switch (this.midCostMs = performance.now() - kk, Rk) {
          case Yr.Jb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Yr.Jb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Yr.Jb.NotDrawn:
            this.skip("not_drawn");
            break;
          case Yr.Jb.Refused:
            this.skip("refused"), this.countRefusal(kk)
        }
      }
      intervalMs() {
        return VY(this.intervals)
      }
      skip(kk) {
        var Rk;
        this.skips.set(kk, (null !== (Rk = this.skips.get(kk)) && void 0 !== Rk ? Rk : 0) + 1), null !== this.lagSamples && this.count(`skip_${kk}`)
      }
      countRefusal(kk) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Rk = this.host.midRefusal(kk);
        0 === Rk && this.count("refused_unexplained");
        for (let jk = 0; jk < 32; jk++) Rk & 1 << jk && this.count(`refused_bit_${jk}`)
      }
      count(kk) {
        var Rk;
        null !== this.lagSamples && null !== PY && (PY[kk] = (null !== (Rk = PY[kk]) && void 0 !== Rk ? Rk : 0) + 1)
      }
      drew(kk, Rk, jk) {
        const rk = jk ? Math.min(uY.look, uY.press) : uY.look;
        rk !== 1 / 0 && kk.add(Rk - rk), uY.look = 1 / 0, jk && (uY.press = 1 / 0)
      }
      lA(kk) {
        var Rk, jk;
        const rk = (kk - this.since) / 1e3;
        if (0 === this.rafDrawn || rk <= 0) return void(this.since = kk);
        const Yk = this.intervalMs(),
          Qk = {
            seconds: Math.round(rk),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / rk * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Yk) ? Math.round(10 * Yk) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [wk, Tk] of this.skips) Qk[`skip_${wk}`] = Tk;
        (0, Bk.logClientMeasurement)("mid_frames", Qk, this.tags), this.since = kk, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new WY(null === (Rk = this.lagSamples) || void 0 === Rk ? void 0 : Rk.raf), this.lagMid = new WY(null === (jk = this.lagSamples) || void 0 === jk ? void 0 : jk.mid)
      }
    }

    function MY(kk) {
      const Rk = [...kk].sort(((kk, Rk) => kk - Rk)),
        jk = kk => {
          var jk;
          return 0 === Rk.length ? null : null !== (jk = Rk[Math.min(Rk.length - 1, Math.ceil(kk * Rk.length) - 1)]) && void 0 !== jk ? jk : null
        };
      return {
        n: Rk.length,
        p50: jk(.5),
        p90: jk(.9),
        p99: jk(.99)
      }
    }
    const kQ = new Set([Yr.sb.KeyDown, Yr.sb.MouseMove, Yr.sb.MouseDown, Yr.sb.Wheel, Yr.sb.TouchStart, Yr.sb.TouchMove]);

    function RQ(kk) {
      return (kk.shiftKey ? Yr.Nb.Shift : 0) | (kk.ctrlKey ? Yr.Nb.Ctrl : 0) | (kk.altKey ? Yr.Nb.Alt : 0) | (kk.metaKey ? Yr.Nb.Meta : 0) | ("repeat" in kk && kk.repeat ? Yr.Nb.Repeat : 0) | (kk.isTrusted ? 0 : Yr.Nb.Untrusted | function(kk) {
        try {
          const {
            editable: Rk,
            outsideView: jk
          } = HY(kk.target);
          return (Rk ? Yr.Nb.UntrustedEditable : 0) | (jk ? Yr.Nb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(kk))
    }

    function jQ(kk) {
      return "touchOnly" !== (0, BY.b)() && "function" === typeof kk.requestPointerLock && !(0, DY.j)(navigator.userAgent)
    }

    function rQ(kk) {
      return 0 === kk.button ? kk.altKey ? oY.e["Alt+Left Click"] : oY.e.Mouse1 : 1 === kk.button ? oY.e.Mouse2 : oY.e.Mouse3
    }

    function YQ(kk) {
      return 1 === kk ? 4 : 2 === kk ? 2 : 1 << kk
    }
    const QQ = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      wQ = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      TQ = 32768,
      cQ = 1;

    function yQ(kk) {
      return Math.min(Math.max(Math.round(kk), 0), 65535)
    }

    function UQ(kk, Rk, jk) {
      const rk = [],
        Yk = (kk, Rk, jk, Yk) => {
          const Qk = kk => {
            (0, LY.q)(kk) || jk(kk)
          };
          kk.addEventListener(Rk, Qk, Yk), rk.push((() => {
            kk.removeEventListener(Rk, Qk, Yk)
          }))
        },
        Qk = {
          capture: !0,
          passive: !0
        },
        wk = (kk, jk, rk, Yk, Qk) => (!(0, ZY.b)() || !kQ.has(kk)) && (Rk(kk, jk, rk, Yk, Qk), !0),
        Tk = () => document.pointerLockElement === kk,
        ck = (0, IY.f)(),
        yk = kk => {
          kk.ctrlKey && jk.ctrlCombosAreGames() && !(0, Zr.d)(kk.target) && !(0, bY.g)(kk) && kk.preventDefault()
        },
        Uk = (kk, rk, Yk) => {
          jk.inspect(kk, rk, !1), Rk(Yr.sb.KeyUp, rk, 0, 0, (0, EY.n)(Yk, kk.timeStamp)), jk.keyReleased(rk)
        },
        Ak = new Map,
        Ck = (kk, Rk, jk) => kk[jk] || ("AltRight" === Rk || "ControlLeft" === Rk) && kk.getModifierState("AltGraph"),
        Ek = new Map,
        Gk = () => {
          Ak.clear(), Ek.clear()
        },
        Lk = kk => {
          if (kk.isTrusted && document.hasFocus())
            for (const [Rk, jk] of Ek) Ek.delete(Rk), Ck(kk, Rk, jk) || (Ak.delete(Rk), Uk(kk, oY.e[Rk], RQ(kk)))
        };
      kk.tabIndex = -1;
      let Dk = 0,
        bk = 0;
      const Bk = () => {
          const Rk = kk.getBoundingClientRect();
          Dk = Rk.left, bk = Rk.top
        },
        Ik = !jk.canLock(),
        dk = Ik && (0, DY.j)(navigator.userAgent);
      let lk = "mouse";
      const Sk = () => !Tk() && ("mouse" === lk || !jk.touchUiShown()),
        qk = (kk, Rk, jk) => {
          const rk = (yQ(kk.clientX - Dk) | yQ(kk.clientY - bk) << 16) >>> 0;
          wk(Yr.sb.MouseMove, Yr.Rb.Point, Rk, jk, rk)
        },
        nk = () => {
          jk.viewShown() && (0, lj.Y)()
        };
      let Kk = !1,
        ak = 0;
      const pk = () => {
        Kk && (Kk = !1, jk.viewShown() && (0, lj.U)())
      };
      rk.push((() => {
        clearTimeout(ak)
      })), Yk(window, "keydown", (kk => {
        "Escape" === kk.key ? (0, lj.I)(!0) : kk.repeat || (0, Zr.d)(kk.target) || (Kk = !0, clearTimeout(ak), ak = window.setTimeout(pk, 0))
      }), Qk), Yk(window, "keydown", (kk => {
        pk(), yk(kk), Lk(kk);
        const Rk = oY.e[kk.code];
        if ("number" !== typeof Rk || !jk.viewShown()) return;
        const rk = (0, Zr.d)(kk.target);
        rk || !jk.prevents(Rk) && !QQ.has(kk.code) || kk.preventDefault(), kk.repeat || jk.inspect(kk, Rk, !0), wk(Yr.sb.KeyDown, Rk, 0, 0, (0, EY.n)(RQ(kk), kk.timeStamp)) && Ak.set(kk.code, Rk), rk || jk.keyPressed(Rk)
      }), {
        capture: !1,
        passive: !1
      }), Yk(window, "keyup", (kk => {
        "Escape" === kk.key && (0, lj.I)(!1), yk(kk), Ak.delete(kk.code), Ek.delete(kk.code), Lk(kk);
        const Rk = oY.e[kk.code];
        "number" === typeof Rk && Uk(kk, Rk, RQ(kk))
      }), {
        capture: !0,
        passive: !1
      }), Yk(window, "mousemove", (kk => {
        "mouse" === lk && Sk() ? qk(kk, kk.movementX, kk.movementY) : Tk() ? (hY(kk.timeStamp, !0), wk(Yr.sb.MouseMove, Yr.Rb.Stamped, kk.movementX, kk.movementY, (0, EY.n)(0, kk.timeStamp))) : wk(Yr.sb.MouseMove, 0, kk.movementX, kk.movementY, 0)
      }), Qk);
      let zk = 0,
        Fk = 0;
      const Hk = [];
      let Zk = 0,
        tk = !1;
      const Xk = (kk, rk) => {
          var Yk;
          const Qk = rk <= 2 ? null !== (Yk = Hk[rk]) && void 0 !== Yk ? Yk : rQ(kk) : void 0;
          void 0 !== Qk && jk.inspect(kk, Qk, !1), Rk(Yr.sb.MouseUp, rk, kk.clientX, kk.clientY, (0, EY.n)(RQ(kk), kk.timeStamp)), void 0 !== Qk && jk.keyReleased(Qk)
        },
        xk = (kk, Rk, jk) => {
          const rk = kk.isTrusted && "number" === typeof kk.buttons;
          if (jk && (Zk = rk && 0 !== (kk.buttons & YQ(Rk)) ? Zk | 1 << Rk : Zk & ~(1 << Rk)), !rk) return; - 1 === Rk && 0 !== kk.buttons && (tk = !0);
          const Yk = (Fk | zk) & Zk;
          if (0 !== Yk && (-1 !== Rk || tk))
            for (let Qk = 0; Yk >> Qk !== 0; Qk++) {
              const jk = 1 << Qk;
              Qk !== Rk && 0 !== (Yk & jk) && 0 === (kk.buttons & YQ(Qk)) && (Zk &= ~jk, zk &= ~jk, 0 !== (Fk & jk) && (Fk &= ~jk, Xk(kk, Qk)))
            }
        };
      let Jk = !1,
        Nk = !1;
      Yk(kk, "mousedown", (kk => {
        if ((0, ZY.b)()) return;
        Lk(kk), xk(kk, kk.button, !0);
        const rk = 1 << kk.button;
        if (!Tk() && (0, lj.R)() && (0, lj.c)() && (Nk = !0, !Jk)) return void(zk |= rk);
        zk &= ~rk;
        const Yk = kk.button <= 2 ? rQ(kk) : void 0;
        void 0 !== Yk && (Hk[kk.button] = Yk, jk.inspect(kk, Yk, !0)), Sk() && qk(kk, 0, 0), Rk(Yr.sb.MouseDown, kk.button, kk.clientX, kk.clientY, (0, EY.n)(RQ(kk), kk.timeStamp)), Fk |= rk, void 0 !== Yk && jk.keyPressed(Yk)
      }), Qk), Yk(window, "mouseup", (kk => {
        Lk(kk), xk(kk, kk.button, !1);
        const Rk = 1 << kk.button,
          jk = 0 !== (zk & ~Fk & Rk);
        zk &= ~Rk, Fk &= ~Rk, jk || Xk(kk, kk.button)
      }), Qk), Yk(kk, "contextmenu", (kk => {
        kk.preventDefault()
      }), {
        passive: !1
      });
      const vk = kk => {
        (Tk() || (0, lj.l)() && (0, zr.A)()) && (kk.ctrlKey || ck && !document.fullscreenElement) && kk.preventDefault()
      };
      Yk(kk, "wheel", (kk => {
        vk(kk), Lk(kk), xk(kk, -1, !1), wk(Yr.sb.Wheel, kk.deltaMode, kk.deltaX, kk.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const fk = {
          capture: !0,
          passive: !1
        },
        ik = kk => {
          kk ? window.addEventListener("wheel", vk, fk) : window.removeEventListener("wheel", vk, fk)
        };
      ik((0, lj.l)()), rk.push((0, lj.x)(ik)), rk.push((() => {
        ik(!1)
      }));
      const Vk = new Map,
        sk = new Set,
        uk = kk => {
          const Rk = "stylus" === kk.touchType;
          for (const jk of Vk.values())
            if (!jk.touched && (Rk || Math.abs(kk.clientX - jk.x) <= cQ && Math.abs(kk.clientY - jk.y) <= cQ)) return jk.touched = !0, !0;
          return !1
        },
        Pk = kk => 32767 & kk,
        mk = new Set,
        hk = kk => jk => {
          hY(jk.timeStamp, kk === Yr.sb.TouchMove);
          const rk = (0, EY.n)(RQ(jk), jk.timeStamp);
          kk !== Yr.sb.TouchStart && kk !== Yr.sb.TouchMove || ((kk, jk) => {
            const rk = kk.touches;
            if (rk)
              for (const Yk of mk) {
                let kk = !1;
                for (let Rk = 0; Rk < rk.length && !kk; Rk++) kk = Pk(rk[Rk].identifier) === Yk;
                kk || (mk.delete(Yk), Rk(Yr.sb.TouchCancel, Yk, 0, 0, jk))
              }
          })(jk, rk);
          const Yk = jk.changedTouches;
          for (let Rk = 0; Rk < Yk.length; Rk++) {
            const jk = Yk[Rk];
            if (kk === Yr.sb.TouchStart && uk(jk) && sk.add(jk.identifier), sk.has(jk.identifier)) {
              kk !== Yr.sb.TouchEnd && kk !== Yr.sb.TouchCancel || sk.delete(jk.identifier);
              continue
            }
            const Qk = Pk(jk.identifier),
              Tk = wk(kk, Qk, jk.clientX - Dk, jk.clientY - bk, rk);
            kk === Yr.sb.TouchStart ? Tk && mk.add(Qk) : kk !== Yr.sb.TouchMove && mk.delete(Qk)
          }
        },
        gk = hk(Yr.sb.TouchStart);
      Yk(kk, "touchstart", (kk => {
        kk.preventDefault(), (0, ZY.b)() || (jk.touchStarting(), gk(kk))
      }), {
        passive: !1
      }), Yk(kk, "touchmove", hk(Yr.sb.TouchMove), Qk), Yk(kk, "touchend", hk(Yr.sb.TouchEnd), Qk), Yk(kk, "touchcancel", hk(Yr.sb.TouchCancel), Qk);
      const ek = kk => TQ | 32767 & kk,
        Wk = (kk, Rk) => {
          wk(kk, ek(Rk.pointerId), Rk.clientX - Dk, Rk.clientY - bk, (0, EY.n)(RQ(Rk), Rk.timeStamp))
        },
        Ok = new xY(nk);
      Yk(window, "pointerdown", (Rk => {
        lk = Rk.pointerType, "mouse" === Rk.pointerType && (Rk.target === kk ? Ok.end(!1) : Ok.press(Rk.target) || nk())
      }), Qk);
      for (const UR of ["pointerup", "pointercancel", "pointermove"]) Yk(window, UR, Ok.onPointer, Qk);
      rk.push((() => {
        Ok.end(!1)
      })), Yk(kk, "pointerdown", (kk => {
        "pen" === kk.pointerType && 0 === kk.button && (0, lj.l)() && (0, zr.A)() && (kk.preventDefault(), (0, ZY.b)() || (Vk.set(kk.pointerId, {
          x: kk.clientX,
          y: kk.clientY,
          touched: !1
        }), jk.touchStarting(), Wk(Yr.sb.TouchStart, kk)))
      }), {
        passive: !1
      }), Yk(window, "pointermove", (kk => {
        lk = (kk => dk && "touch" === kk.pointerType && 0 === kk.buttons)(kk) ? "mouse" : kk.pointerType, Vk.has(kk.pointerId) && Wk(Yr.sb.TouchMove, kk), "mouse" !== lk && Sk() && qk(kk, 0, 0)
      }), Qk);
      const Mk = kk => Rk => {
        Vk.delete(Rk.pointerId) && Wk(kk, Rk)
      };
      Yk(window, "pointerup", Mk(Yr.sb.TouchEnd), Qk), Yk(window, "pointercancel", Mk(Yr.sb.TouchCancel), Qk);
      let kR = 0,
        RR = !1;
      const jR = () => {
          kR = 0, RR && jk.coverHeld() || (Bk(), jk.resized())
        },
        rR = () => {
          if (RR && jk.coverHeld()) return;
          const kk = jk.sizeCanvas();
          null !== kk && (RR = !0, Rk(Yr.sb.Resize, 0, kk.cssWidth, kk.cssHeight, (0, EY.g)(kk.renderScale))), Bk(), jk.resized(), 0 === kR && (kR = requestAnimationFrame(jR))
        };
      Yk(window, "resize", rR, Qk), rk.push(jk.watchRenderScale(rR)), rk.push((() => {
        cancelAnimationFrame(kR)
      })), Yk(window, "focus", (kk => {
        kk.isTrusted && (Rk(Yr.sb.Focus, 0, 0, 0, 0), jk.viewShown() && (0, lj.Y)())
      }), {
        passive: !0
      });
      const YR = () => {
          (0, lj.I)(!1), Ok.end(!1), zk = 0
        },
        QR = () => {
          mk.clear(), Vk.clear(), sk.clear()
        };
      let wR = 0,
        TR = 0;
      Yk(window, "blur", (rk => {
        YR(), (0, lj.h)();
        for (const kk of Ak.keys()) {
          const Rk = wQ.get(kk);
          void 0 !== Rk && Ek.set(kk, Rk)
        }
        rk.isTrusted && ((kk => {
          for (const [jk, rk] of Vk) Rk(Yr.sb.TouchCancel, ek(jk), rk.x, rk.y, (0, EY.n)(0, kk));
          Vk.clear()
        })(rk.timeStamp), Rk(Yr.sb.Blur, Yr.m.KeepTouches, 0, 0, 0)), ck && rk.isTrusted && (zY((() => (0, zr.A)() && jk.viewShown()), (() => {
          kk.focus({
            preventScroll: !0
          })
        })), clearTimeout(TR), TR = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const kk of Ak.values()) Uk(rk, kk, 0);
            Gk()
          }
        }), qY)), clearTimeout(wR), wR = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, zr.A)() && jk.viewShown() && kk.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), rk.push((() => {
        clearTimeout(wR), clearTimeout(TR), clearTimeout(nY)
      })), Yk(window, "mousedown", (Rk => {
        ck && Rk.isTrusted && !document.hasFocus() && (0, zr.A)() && jk.viewShown() && (window.focus(), kk.focus({
          preventScroll: !0
        }))
      }), Qk), Yk(document, "visibilitychange", (() => {
        document.hidden ? (Rk(Yr.sb.Blur, 0, 0, 0, 0), QR()) : document.hasFocus() && Rk(Yr.sb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), rk.push((0, ZY.h)((() => {
        YR(), Rk(Yr.sb.Blur, Yr.m.Release, 0, 0, 0), jk.keysReleased(), Gk(), Fk = 0, QR(), Rk(Yr.sb.Joystick, 0, 0, 0, 0), document.hasFocus() && Rk(Yr.sb.Focus, 0, 0, 0, 0)
      })));
      const cR = () => Ik && !(0, lj.l)() ? Yr.mc.Lockless : Yr.mc.Released,
        yR = kk => {
          Tk() && (Jk = !1, Nk = !1), Rk(Yr.sb.PointerLock, Tk() ? Yr.mc.Locked : cR(), 0, 0, 0), (0, lj.O)(Tk(), null === kk || void 0 === kk ? void 0 : kk.timeStamp)
        };
      return Yk(document, "pointerlockchange", yR, {
        passive: !0
      }), Yk(document, "pointerlockerror", (() => {
        Jk ||= Nk, Nk = !1, (0, lj.v)()
      }), {
        passive: !0
      }), Ik && rk.push((0, lj.x)((() => {
        Rk(Yr.sb.PointerLock, cR(), 0, 0, 0)
      }))), rR(), Rk(document.hasFocus() ? Yr.sb.Focus : Yr.sb.Blur, 0, 0, 0, 0), yR(), () => {
        for (const kk of rk.splice(0)) kk()
      }
    }
    var AQ = jk(6119),
      CQ = jk(6913),
      EQ = jk(39010),
      GQ = jk(62);
    const LQ = new Map(oY.b.map(((kk, Rk) => [kk, Rk]))),
      DQ = ["jump", "primary-fire", "alt-fire"],
      bQ = ["primary-fire", "alt-fire"];

    function BQ(kk) {
      return `${GQ.c}${kk}`
    }
    const IQ = ["forward", "backward", "left", "right", "sprint", "jump"];

    function dQ(kk) {
      const Rk = [];
      for (const jk of kk) {
        const kk = "string" === typeof jk ? oY.e[jk] : void 0;
        "number" === typeof kk && Rk.push(kk)
      }
      return Rk
    }
    class lQ {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [kk, Rk] of Object.entries(oY.c)) this.keys.set(kk, Rk);
        this.updateKeySets()
      }
      prevents(kk) {
        return this.preventKeys.has(kk)
      }
      moves(kk) {
        return this.movementKeys.has(kk)
      }
      checks(kk, Rk) {
        return (Rk ? this.checkedDown : this.checkedUp).has(kk)
      }
      sync(kk, Rk) {
        for (const [jk, rk] of this.keys) {
          const Yk = kk(BQ(jk)),
            Qk = Array.isArray(Yk) ? dQ(Yk) : oY.c[jk];
          (Qk.length !== rk.length || Qk.some(((kk, Rk) => kk !== rk[Rk]))) && this.bind(jk, Qk, Rk)
        }
      }
      bind(kk, Rk, jk) {
        const rk = LQ.get(kk);
        if (void 0 !== rk) {
          jk(Yr.sb.Binding, 0, 0, 0, rk | Yr.j.Clear << 8);
          for (const Qk of [...Rk, ...null !== (Yk = oY.d[kk]) && void 0 !== Yk ? Yk : []]) {
            var Yk;
            jk(Yr.sb.Binding, Qk, 0, 0, rk | Yr.j.Add << 8)
          }
          this.keys.set(kk, Rk), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const rk of oY.i)
          for (const Rk of null !== (kk = this.keys.get(oY.b[rk])) && void 0 !== kk ? kk : []) {
            var kk;
            this.preventKeys.add(Rk)
          }
        this.movementKeys.clear();
        for (const rk of IQ)
          for (const kk of null !== (Rk = this.keys.get(rk)) && void 0 !== Rk ? Rk : []) {
            var Rk;
            this.movementKeys.add(kk)
          }
        for (const [rk, Yk] of [
            [this.checkedDown, DQ],
            [this.checkedUp, bQ]
          ]) {
          rk.clear();
          for (const kk of Yk)
            for (const Rk of null !== (jk = this.keys.get(kk)) && void 0 !== jk ? jk : []) {
              var jk;
              rk.add(Rk)
            }
        }
      }
    }
    var SQ = jk(7809),
      qQ = jk(42216);
    const nQ = "[bloxd-wasm-client]";
    let KQ = null;

    function aQ(kk, Rk) {
      KQ && Rk.writePendingInput() && KQ.push(function(kk, Rk) {
        let jk = "";
        for (const rk of Rk) jk += rk.toString(16).padStart(2, "0");
        return jk ? `${kk} ${jk}` : String(kk)
      }(kk, Rk.rings.input.written()))
    }
    const pQ = [];

    function zQ(kk, Rk, jk, rk) {
      kk === Yr.R.InputAction && rk === Yr.lb && pQ.push(Rk.getUint32(jk, !0))
    }
    var FQ = jk(44097),
      HQ = jk(41634);
    const ZQ = 6e4,
      oQ = 3e5;
    var tQ = jk(6620);
    var XQ = jk(41748),
      xQ = jk(44104),
      JQ = jk(12);

    function NQ(kk, Rk) {
      const jk = JQ.sb.encode(Rk);
      ! function(kk, Rk) {
        let jk = Rk >= 0 ? 2 * Rk : 2 * -Rk - 1;
        for (; jk >= 128;) kk.push(jk % 128 | 128), jk = Math.floor(jk / 128);
        kk.push(jk)
      }(kk, jk.length);
      for (const rk of jk) kk.push(rk)
    }
    let vQ, fQ, iQ;
    (() => {
      const kk = ["length", 0, 36, 1, "t", 2, "a", 232, 199, null, 5, "b", 4, 221, 3, 39, "resolv", "e", "then", 6, "g", 53, 88, 239, 8, 79, 150, "postCo", "okies", void 0, 244, !1, !0, 139, 241, 7, 92, 114, 110, "h", 153, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "': ", 219, 105, "f", "d", 11, "i", 38, 190, "Block ", "image "];

      function Rk() {}
      const rk = (kk[1], JQ[kk[4]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Yk = (kk[1], JQ[kk[4]])("QkFCWUxPTg=="),
        Qk = (kk[1], JQ[kk[4]])("QW5kZXNpdGU="),
        wk = (kk[1], JQ[kk[4]])("U21vb3RoIEdyYW5pdGU="),
        Tk = (kk[1], JQ[kk[4]])("RGlvcml0ZQ=="),
        ck = async (rk, Yk, Qk, wk) => {
          "_LtxNi2" in Rk && function(...Rk) {
            Uk(Rk[kk[0]] = kk[1], Rk[-kk[15]] = function(...jk) {
              return Uk(jk[kk[0]] = kk[5], jk[kk[6]] = [], jk[kk[7]] = jk[kk[1]].length, jk[kk[1]].sort(((kk, Rk) => kk - Rk)), Rk[kk[8]](jk[kk[6]], [], kk[1], jk[kk[7]], jk[kk[1]], jk[kk[3]])), jk[kk[6]]
            }, Rk[kk[8]] = function(...jk) {
              if (Uk(jk[kk[0]] = kk[19], jk[-kk[13]] = kk[9]), !(jk[kk[10]] < kk[1])) {
                if (jk[kk[10]] === kk[1]) return jk[kk[1]].push(jk[kk[3]]);
                for (jk[kk[11]] = jk[kk[5]]; jk[kk[11]] < jk[kk[14]] && !(jk[kk[12]][jk[kk[11]]] > jk[kk[10]]); jk[kk[11]]++) jk[kk[11]] > jk[kk[5]] && jk[kk[12]][jk[kk[11]]] === jk[kk[12]][jk[kk[11]] - kk[3]] || Uk(jk[-kk[13]] = Array.from(jk[kk[3]]), jk[-kk[13]].push(jk[kk[12]][jk[kk[11]]]), Rk[kk[8]](jk[kk[1]], jk[-kk[13]], jk[kk[11]] + kk[3], jk[kk[14]], jk[kk[12]], jk[kk[10]] - jk[kk[12]][jk[kk[11]]]))
              }
            }, console.log(Rk[-kk[15]]))
          }();
          const [{
            clientSideServerUrls: Tk
          }, {
            HttpPayloadType: ck,
            postJsonWithMetricsCookiesAndCustomResponse: yk
          }] = await Promise.all([Promise[kk[16] + kk[17]]()[kk[18]]((() => jk(1543))), Promise[kk[16] + kk[17]]()[kk[18]](((...rk) => (rk[kk[0]] = kk[1], "kxat92" in Rk && function(...Rk) {
            Uk(Rk[kk[0]] = kk[1], Rk[kk[26]] = function(...Rk) {
              for (Uk(Rk[kk[0]] = kk[3], Rk[kk[3]] = kk[1], Rk[-kk[21]] = {}, Rk[kk[22]] = kk[1], Rk[-kk[23]] = kk[1], Rk[-kk[25]] = kk[1], Rk[kk[19]] = Rk[kk[1]].length), Rk[kk[20]] = kk[1]; Rk[kk[20]] < Rk[kk[19]]; Rk[kk[20]]++) {
                for (Uk(Rk[-kk[21]] = {}, Rk[kk[22]] = kk[1], Rk[-kk[23]] = kk[3]), Rk[kk[24]] = Rk[kk[20]] + kk[3]; Rk[kk[24]] < Rk[kk[19]]; Rk[kk[24]]++) Rk[kk[1]][Rk[kk[20]]].x !== Rk[kk[1]][Rk[kk[24]]].x || Rk[kk[1]][Rk[kk[20]]].y !== Rk[kk[1]][Rk[kk[24]]].y ? (Rk[kk[1]][Rk[kk[20]]].y === Rk[kk[1]][Rk[kk[24]]].y ? Rk[-kk[25]] = Number.MAX_SAFE_INTEGER : Rk[-kk[25]] = (Rk[kk[1]][Rk[kk[20]]].x - Rk[kk[1]][Rk[kk[24]]].x) / (Rk[kk[1]][Rk[kk[20]]].y - Rk[kk[1]][Rk[kk[24]]].y), Rk[-kk[21]][Rk[-kk[25]]] || (Rk[-kk[21]][Rk[-kk[25]]] = kk[1]), Uk(Rk[-kk[21]][Rk[-kk[25]]]++, Rk[kk[22]] = Math.max(Rk[kk[22]], Rk[-kk[21]][Rk[-kk[25]]]))) : Rk[-kk[23]]++;
                Uk(Rk[kk[22]] += Rk[-kk[23]], Rk[kk[3]] = Math.max(Rk[kk[3]], Rk[kk[22]]))
              }
              return Rk[kk[3]]
            }, console.log(Rk[kk[26]]))
          }(), jk(1463))))]), Ak = Tk.getHttpUrlFromWebSocketUrl(rk.endpoint), Ck = rk[kk[27] + kk[28]] === kk[9] ? kk[29] : await rk[kk[27] + kk[28]]();
          await yk("" + Ak + Yk, Qk, {
            retries: wk
          }, ck.blob, Ck)
        };
      vQ = async (jk, rk) => {
        "X7IQDI" in Rk && function(...Rk) {
          Uk(Rk[kk[0]] = kk[1], Rk[kk[6]] = function(...jk) {
            return jk[kk[0]] = kk[5], Rk[kk[11]]({}, jk[kk[1]], jk[kk[3]])
          }, Rk[kk[11]] = function(...jk) {
            if (Uk(jk[kk[0]] = kk[14], jk[kk[14]] = {}), jk[kk[1]][jk[kk[3]] + jk[kk[5]]] !== kk[29]) return jk[kk[1]][jk[kk[3]] + jk[kk[5]]];
            if (jk[kk[3]] === jk[kk[5]]) return kk[32];
            for (jk[kk[12]] = kk[1]; jk[kk[12]] < jk[kk[3]].length; jk[kk[12]]++) jk[kk[14]][jk[kk[3]][jk[kk[12]]]] === kk[29] && (jk[kk[14]][jk[kk[3]][jk[kk[12]]]] = kk[1]), jk[kk[14]][jk[kk[5]][jk[kk[12]]]] === kk[29] && (jk[kk[14]][jk[kk[5]][jk[kk[12]]]] = kk[1]), Uk(jk[kk[14]][jk[kk[3]][jk[kk[12]]]]++, jk[kk[14]][jk[kk[5]][jk[kk[12]]]]--);
            for (jk[-kk[30]] in jk[kk[14]])
              if (jk[kk[14]][jk[-kk[30]]] !== kk[1]) return jk[kk[1]][jk[kk[3]] + jk[kk[5]]] = kk[31], kk[31];
            for (jk[kk[19]] = kk[3]; jk[kk[19]] < jk[kk[3]].length; jk[kk[19]]++)
              if (Rk[kk[11]](jk[kk[1]], jk[kk[3]].substr(kk[1], jk[kk[19]]), jk[kk[5]].substr(kk[1], jk[kk[19]])) && Rk[kk[11]](jk[kk[1]], jk[kk[3]].substr(jk[kk[19]]), jk[kk[5]].substr(jk[kk[19]])) || Rk[kk[11]](jk[kk[1]], jk[kk[3]].substr(kk[1], jk[kk[19]]), jk[kk[5]].substr(jk[kk[5]].length - jk[kk[19]])) && Rk[kk[11]](jk[kk[1]], jk[kk[3]].substr(jk[kk[19]]), jk[kk[5]].substr(kk[1], jk[kk[5]].length - jk[kk[19]]))) return jk[kk[1]][jk[kk[3]] + jk[kk[5]]] = kk[32], kk[32];
            return jk[kk[1]][jk[kk[3]] + jk[kk[5]]] = kk[31], kk[31]
          }, console.log(Rk[kk[6]]))
        }();
        const Yk = function(kk, Rk, jk, rk) {
          const Yk = [];
          NQ(Yk, kk), NQ(Yk, Rk), NQ(Yk, jk);
          for (const Qk of rk) Yk.push(Qk);
          return Yk
        }(jk.game, jk.lobby, jk.sessionId, rk);
        try {
          function Qk(...Rk) {
            Uk(Rk[kk[0]] = kk[1], Rk[-kk[36]] = function(...jk) {
              return Uk(jk[kk[0]] = kk[5], jk[-kk[33]] = [], jk[kk[14]] = jk[kk[1]].length, jk[kk[1]].sort(((kk, Rk) => kk - Rk)), Rk[kk[34]](jk[-kk[33]], [], kk[1], jk[kk[14]], jk[kk[1]], jk[kk[3]])), jk[-kk[33]]
            }, Rk[kk[34]] = function(...jk) {
              if (Uk(jk[kk[0]] = kk[19], jk[kk[19]] = kk[9]), !(jk[kk[10]] < kk[1])) {
                if (jk[kk[10]] === kk[1]) return jk[kk[1]].push(jk[kk[3]]);
                for (jk[kk[35]] = jk[kk[5]]; jk[kk[35]] < jk[kk[14]] && !(jk[kk[12]][jk[kk[35]]] > jk[kk[10]]); jk[kk[35]]++) jk[kk[35]] > jk[kk[5]] && jk[kk[12]][jk[kk[35]]] === jk[kk[12]][jk[kk[35]] - kk[3]] || Uk(jk[kk[19]] = Array.from(jk[kk[3]]), jk[kk[19]].push(jk[kk[12]][jk[kk[35]]]), Rk[kk[34]](jk[kk[1]], jk[kk[19]], jk[kk[35]] + kk[3], jk[kk[14]], jk[kk[12]], jk[kk[10]] - jk[kk[12]][jk[kk[35]]]))
              }
            }, console.log(Rk[-kk[36]]))
          }
          "FAu23Xz" in Rk && Qk(), await ck(jk, "/persisted/keep-alive", {
            type: "GA",
            data: Yk
          }, kk[14])
        } catch (Tk) {
          function yk(...Rk) {
            Uk(Rk[kk[0]] = kk[1], Rk[kk[6]] = function(...Rk) {
              for (Uk(Rk[kk[0]] = kk[3], Rk[kk[6]] = kk[1], Rk[kk[11]] = {}, Rk[kk[14]] = kk[1], Rk[kk[38]] = kk[1], Rk[kk[40]] = kk[1], Rk[-kk[37]] = Rk[kk[1]].length), Rk[kk[20]] = kk[1]; Rk[kk[20]] < Rk[-kk[37]]; Rk[kk[20]]++) {
                for (Uk(Rk[kk[11]] = {}, Rk[kk[14]] = kk[1], Rk[kk[38]] = kk[3]), Rk[kk[39]] = Rk[kk[20]] + kk[3]; Rk[kk[39]] < Rk[-kk[37]]; Rk[kk[39]]++) Rk[kk[1]][Rk[kk[20]]].x !== Rk[kk[1]][Rk[kk[39]]].x || Rk[kk[1]][Rk[kk[20]]].y !== Rk[kk[1]][Rk[kk[39]]].y ? (Rk[kk[1]][Rk[kk[20]]].y === Rk[kk[1]][Rk[kk[39]]].y ? Rk[kk[40]] = Number.MAX_SAFE_INTEGER : Rk[kk[40]] = (Rk[kk[1]][Rk[kk[20]]].x - Rk[kk[1]][Rk[kk[39]]].x) / (Rk[kk[1]][Rk[kk[20]]].y - Rk[kk[1]][Rk[kk[39]]].y), Rk[kk[11]][Rk[kk[40]]] || (Rk[kk[11]][Rk[kk[40]]] = kk[1]), Uk(Rk[kk[11]][Rk[kk[40]]]++, Rk[kk[14]] = Math.max(Rk[kk[14]], Rk[kk[11]][Rk[kk[40]]]))) : Rk[kk[38]]++;
                Uk(Rk[kk[14]] += Rk[kk[38]], Rk[kk[6]] = Math.max(Rk[kk[6]], Rk[kk[14]]))
              }
              return Rk[kk[6]]
            }, console.log(Rk[kk[6]]))
          }
          "Z7j9JD" in Rk && yk(), console.warn(Tk)
        }
      };
      const yk = (...jk) => (jk[kk[0]] = kk[5], "bGn9Mwp" in Rk && function(...Rk) {
        Rk[kk[0]] = kk[1]
      }(), Object.getOwnPropertyDescriptor(jk[kk[1]], jk[kk[3]]));

      function Uk() {
        Uk = function() {}
      }
      fQ = (...jk) => (jk[kk[0]] = kk[1], "FDQ9VvV" in Rk && function(...Rk) {
        Uk(Rk[kk[0]] = kk[1], Rk[-kk[52]] = function(...Rk) {
          if (Uk(Rk[kk[0]] = kk[3], Rk[kk[3]] = Rk[kk[1]].length), Rk[kk[3]] < kk[5]) return kk[1];
          if (Uk(Rk[kk[5]] = Math.max(...Rk[kk[1]]), Rk[-kk[45]] = Math.min(...Rk[kk[1]])), Rk[kk[5]] === Rk[-kk[45]]) return kk[1];
          for (Uk(Rk[kk[48]] = Array(Rk[kk[3]] - kk[3]).fill(Number.MAX_SAFE_INTEGER), Rk[kk[17]] = Array(Rk[kk[3]] - kk[3]).fill(Number.MIN_SAFE_INTEGER), Rk[kk[47]] = Math.ceil((Rk[kk[5]] - Rk[-kk[45]]) / (Rk[kk[3]] - kk[3])), Rk[kk[46]] = kk[1]), Rk[kk[39]] = kk[1]; Rk[kk[39]] < Rk[kk[3]]; Rk[kk[39]]++) Rk[kk[1]][Rk[kk[39]]] !== Rk[-kk[45]] && Rk[kk[1]][Rk[kk[39]]] !== Rk[kk[5]] && Uk(Rk[kk[46]] = Math.floor((Rk[kk[1]][Rk[kk[39]]] - Rk[-kk[45]]) / Rk[kk[47]]), Rk[kk[48]][Rk[kk[46]]] = Math.min(Rk[kk[48]][Rk[kk[46]]], Rk[kk[1]][Rk[kk[39]]]), Rk[kk[17]][Rk[kk[46]]] = Math.max(Rk[kk[17]][Rk[kk[46]]], Rk[kk[1]][Rk[kk[39]]]));
          for (Uk(Rk[kk[50]] = Number.MIN_SAFE_INTEGER, Rk[kk[51]] = Rk[-kk[45]]), Rk[kk[49]] = kk[1]; Rk[kk[49]] < Rk[kk[3]] - kk[3]; Rk[kk[49]]++) Rk[kk[48]][Rk[kk[49]]] === Number.MAX_SAFE_INTEGER && Rk[kk[17]][Rk[kk[49]]] === Number.MIN_SAFE_INTEGER || Uk(Rk[kk[50]] = Math.max(Rk[kk[50]], Rk[kk[48]][Rk[kk[49]]] - Rk[kk[51]]), Rk[kk[51]] = Rk[kk[17]][Rk[kk[49]]]);
          return Rk[kk[50]] = Math.max(Rk[kk[50]], Rk[kk[5]] - Rk[kk[51]]), Rk[kk[50]]
        }, console.log(Rk[-kk[52]]))
      }(), (kk[1], JQ.N)(), yk(navigator, rk) !== kk[29] ? Qk : yk(window, Yk) === kk[29] ? wk : Tk), iQ = async rk => {
        try {
          function Yk(...Rk) {
            var jk;
            Uk(Rk[kk[0]] = kk[1], jk = function(...Rk) {
              Uk(Rk[kk[0]] = kk[3], this.capacity = Rk[kk[1]], this.length = kk[1], this.map = {}, this.head = kk[9], this.tail = kk[9])
            }, jk.prototype.get = function(...Rk) {
              var jk;
              return Uk(Rk[kk[0]] = kk[3], jk = this.map[Rk[kk[1]]]), jk ? (this.remove(jk), this.insert(jk.key, jk.val), jk.val) : -kk[3]
            }, jk.prototype.put = function(...Rk) {
              Uk(Rk[kk[0]] = kk[5], this.map[Rk[kk[1]]] ? (this.remove(this.map[Rk[kk[1]]]), this.insert(Rk[kk[1]], Rk[kk[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(Rk[kk[1]], Rk[kk[3]])) : (this.insert(Rk[kk[1]], Rk[kk[3]]), this.length++))
            }, jk.prototype.remove = function(...Rk) {
              Uk(Rk[kk[0]] = kk[3], Rk[kk[6]] = Rk[kk[1]].prev, Rk[kk[11]] = Rk[kk[1]].next), Rk[kk[11]] && (Rk[kk[11]].prev = Rk[kk[6]]), Rk[kk[6]] && (Rk[kk[6]].next = Rk[kk[11]]), this.head === Rk[kk[1]] && (this.head = Rk[kk[11]]), this.tail === Rk[kk[1]] && (this.tail = Rk[kk[6]]), delete this.map[Rk[kk[1]].key]
            }, jk.prototype.insert = function(...Rk) {
              Uk(Rk[kk[0]] = kk[5], Rk[kk[5]] = new List(Rk[kk[1]], Rk[kk[3]]), this.tail ? (this.tail.next = Rk[kk[5]], Rk[kk[5]].prev = this.tail, this.tail = Rk[kk[5]]) : (this.tail = Rk[kk[5]], this.head = Rk[kk[5]]), this.map[Rk[kk[1]]] = Rk[kk[5]])
            }, console.log(jk))
          }
          "v14lXn" in Rk && Yk();
          const Qk = fQ(),
            {
              retryTransientHttpFailures: Tk
            } = await Promise[kk[16] + kk[17]]()[kk[18]](((...rk) => (rk[kk[0]] = kk[1], "RP_3gx" in Rk && (module.exports = async (Rk = () => {
              throw new Error("No redacted path provided")
            }) => {
              const jk = new Set(process.argv.slice(kk[5]));
              if (!jk.has("--version")) {
                if (jk.size !== kk[3]) return kk[31];
                if (!jk.has("-v")) return kk[31]
              }
              return await (async () => void 0 === await Rk() ? " (local)" : "")(), kk[32]
            }), jk(2412))));
          await Tk(kk[53] + kk[54] + "post", (() => ck(rk, "/images/" + Qk + ".png", {
            block: Qk
          }, kk[1])), 8e3)
        } catch (wk) {
          console.error(kk[53] + kk[54] + "post failed:", wk)
        }
      }
    })();
    var VQ = jk(44044);
    const sQ = 1e3 * VQ.b.seatReservationSeconds - 3e3;
    class uQ {
      constructor(kk) {
        var Rk, jk, rk, Yk;
        let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Rk = Qk.wallNow) && void 0 !== Rk ? Rk : Date.now, this.monoNow = null !== (jk = Qk.monoNow) && void 0 !== jk ? jk : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (rk = Qk.sleep) && void 0 !== rk ? rk : Aj.e, this.follow = new Uj.e(Qk.signal);
        const wk = null !== (Yk = Qk.fetch) && void 0 !== Yk ? Yk : fetch;
        this.seat = (0, vr.k)(kk.endpoint, kk.roomName, kk.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (kk, Rk) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), wk(kk, Rk)),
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
      async take(kk) {
        if ("rematched" === this.use) return;
        (0, Uj.t)(kk);
        const Rk = "pending" !== this.request,
          jk = () => {
            this.abort((0, Uj.f)(kk))
          };
        let rk;
        null === kk || void 0 === kk || kk.addEventListener("abort", jk, {
          once: !0
        });
        try {
          rk = await this.seat
        } catch (Yk) {
          if ((0, Uj.t)(kk), !Rk) throw Yk;
          return void(this.use = "lost")
        } finally {
          null === kk || void 0 === kk || kk.removeEventListener("abort", jk)
        }
        if ((0, Uj.t)(kk), !(this.ageMs() > sQ)) return this.use = "taken", rk;
        this.use = "renewed"
      }
      async reserveInstead(kk, Rk) {
        try {
          return await kk()
        } catch (jk) {
          const Yk = this.holdLeftMs();
          if (!(jk instanceof AR.l) || jk.code !== rk.c.duplicateLobbyNameError.code || 0 === Yk) throw jk;
          return await this.sleep(Yk + 500, Rk), kk()
        }
      }
      release() {
        const {
          request: kk,
          use: Rk
        } = this, jk = this.holdsNoSeat();
        return this.abort(), "taken" === Rk || jk ? null : {
          unused: "unused" === Rk ? "abandoned" : Rk,
          answered: "answered" === kk,
          xJ: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var kk;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Rk = null !== (kk = this.answeredAt) && void 0 !== kk ? kk : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          jk = Math.max(this.wallNow() - Rk.wall, this.monoNow() - Rk.mono);
        return Math.max(0, 1e3 * VQ.b.seatReservationSeconds - jk)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(kk) {
        (0, Uj.m)(this.follow.controller, kk)
      }
    }
    var PQ = jk(41354),
      mQ = jk(44111);
    const hQ = [0, 1e3, 4e3],
      gQ = hQ.length,
      eQ = new Uint8Array(0);
    class WQ {
      constructor(kk) {
        if (this.options = kk, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === kk.module) return this.stopped = !0, void kk.fail("no wasm module for the meshing workers");
        kk.loadWorkers().then((kk => {
          if (this.stopped) return;
          const {
            count: Rk
          } = kk;
          this.workers = kk;
          for (let jk = 0; jk < Rk; jk++) this.slots.push({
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
          for (let jk = 0; jk < Rk; jk++) this.start(jk)
        }), (kk => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", kk))
        }))
      }
      take(kk, Rk, jk) {
        const rk = this.slots[Rk];
        if (kk === Yr.Ud.Retire) return void(rk && !rk.gone && (this.endWorker(Rk), rk.started = !1, this.giveUp(Rk, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Yk = null === rk || void 0 === rk ? void 0 : rk.worker;
        if (!Yk || !rk.started) return;
        const Qk = jk.byteLength;
        let wk = null;
        kk === Yr.Ud.Mesh && rk.heapRetries > 0 && (rk.heapRetries--, wk = this.pooled(Qk, !0)), wk ??= this.buffer(Qk), new Uint8Array(wk, 0, Qk).set(jk), Yk.postMessage({
          type: "job",
          kind: kk,
          bytes: wk,
          len: Qk
        }, [wk])
      }
      takeFailedMeshJobs() {
        const kk = this.failedJobs;
        return this.failedJobs = 0, kk
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let kk = 0; kk < this.slots.length; kk++) {
          const Rk = this.slots[kk];
          MQ(Rk), Rk.startsWithoutResult = 0, Rk.trapsWithoutResult = 0, null !== Rk.worker && (this.endWorker(kk), this.tellLost(kk))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let kk = 0; kk < this.slots.length; kk++) this.start(kk)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Rk of this.slots) {
          var kk;
          OQ(Rk), MQ(Rk), null === (kk = Rk.worker) || void 0 === kk || kk.terminate(), Rk.worker = null, Rk.started = !1
        }
      }
      start(kk) {
        const Rk = this.slots[kk];
        MQ(Rk);
        const {
          module: jk
        } = this.options, {
          workers: rk
        } = this;
        if (this.stopped || this.resting || Rk.gone || null === jk || null === rk) return;
        if (Rk.startsWithoutResult >= gQ) return void this.giveUp(kk, `failed to start ${gQ} times in a row`, "no meshing worker would start");
        let Yk;
        Rk.startsWithoutResult++;
        try {
          Yk = rk.create()
        } catch (Qk) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${kk} did not start`, Qk), void this.failStart(kk, `it did not start: ${(0,PQ.k)(Qk)}`)
        }
        Rk.worker = Yk, Yk.onmessage = jk => {
          let {
            data: rk
          } = jk;
          Rk.worker === Yk && this.onReply(kk, rk)
        }, Yk.onmessageerror = () => {
          Rk.worker === Yk && this.lose(kk, "a reply could not be read")
        }, Yk.onerror = jk => {
          jk.preventDefault(), Rk.worker === Yk && this.lose(kk, jk.message || "its script failed")
        };
        try {
          Yk.postMessage({
            type: "start",
            module: jk,
            maxKeptLightStates: rk.maxKeptLightStates
          })
        } catch (Qk) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${kk} could not be sent the module`, Qk), Yk.terminate(), Rk.worker = null, void this.failStart(kk, `it could not be sent the module: ${(0,PQ.k)(Qk)}`)
        }
        Rk.watch = new mQ.h(mQ.c, (Rk => {
          this.lose(kk, (0, mQ.k)(Rk), (() => {
            this.options.onStartTimeout(Rk)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(kk, Rk) {
        const jk = this.slots[kk];
        switch (Rk.type) {
          case "started":
            OQ(jk), jk.started = !0, this.options.write(0, Yr.Sd.WorkerStarted, 0, kk, 0, eQ);
            break;
          case "lost":
            this.lose(kk, Rk.reason);
            break;
          case "memory":
            var rk, Yk;
            null === (rk = (Yk = this.options).onMemoryStats) || void 0 === rk || rk.call(Yk, kk, Rk.stats);
            break;
          case "result": {
            const rk = Rk.status === Yr.ub.Trapped;
            if (0 !== Rk.jobId) {
              if (rk) this.countFailedJob(Rk.outOfMemory, "light_trap", Rk.trap);
              else if (jk.startsWithoutResult = 0, jk.trapsWithoutResult = 0, Rk.status === Yr.ub.Refused) {
                const jk = function(kk) {
                  if (kk.byteLength < 32) return "(no reason)";
                  const Rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength),
                    jk = Math.min(Rk.getUint32(28, !0), kk.byteLength - 28 - 4);
                  return (new TextDecoder).decode(kk.subarray(32, 32 + jk)).slice(0, 200)
                }(new Uint8Array(Rk.bytes, 0, Rk.len));
                this.countFailedJob(cr.c.test(jk), "light_refused_input", jk), this.logRefusal(kk, jk)
              }
              Rk.status === Yr.ub.HeapRefused && (jk.heapRetries = Math.min(jk.heapRetries + 1, 4), this.logHeapRefusal(kk))
            }
            if (this.options.write(Rk.jobId, Yr.Sd.JobResult, Rk.status, kk, Rk.workerUs, new Uint8Array(Rk.bytes, 0, Rk.len)), this.recycle(Rk.bytes), Rk.spare && this.recycle(Rk.spare), !rk) break;
            if (jk.startsWithoutResult = 0, 0 === Rk.jobId) {
              this.lose(kk, `the tables trapped its wasm: ${Rk.trap}`);
              break
            }
            jk.trapsWithoutResult++;
            const Yk = jk.trapsWithoutResult > 6;
            jk.gone ||= Yk, this.lose(kk, `a job trapped its wasm: ${Rk.trap}`), Yk && this.giveUp(kk, `trapped ${jk.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(kk, Rk, jk) {
        if (kk) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Rk) || (this.faultsReported.add(Rk), this.options.onLightFault(Rk, jk));
        this.failedJobs++
      }
      logRefusal(kk, Rk) {
        var jk;
        !this.refusals.has(Rk) && this.refusals.size >= 16 && (Rk = "(other reasons)");
        const rk = (null !== (jk = this.refusals.get(Rk)) && void 0 !== jk ? jk : 0) + 1;
        this.refusals.set(Rk, rk), (0, sr.q)(rk) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} refused a chunk (${rk} so far for this reason): ${Rk}`)
      }
      logHeapRefusal(kk) {
        this.heapRefusals++, (0, sr.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(kk, Rk, jk) {
        const rk = this.slots[kk];
        if (MQ(rk), rk.gone = !0, rk.goneFor = {
            why: Rk,
            failure: jk
          }, console.warn(`[bloxd-wasm-client] meshing worker ${kk} ${Rk}: giving up on it`), this.slots.every((kk => kk.gone))) {
          this.stop();
          const kk = new Set(this.slots.map((kk => {
              var Rk;
              return null === (Rk = kk.goneFor) || void 0 === Rk ? void 0 : Rk.failure
            }))),
            Rk = this.slots.map(((kk, Rk) => {
              var jk, rk;
              return `worker ${Rk} ${null!==(jk=null===(rk=kk.goneFor)||void 0===rk?void 0:rk.why)&&void 0!==jk?jk:"went"}`
            })),
            Yk = 1 === kk.size ? jk : `no meshing worker is left (${Rk.join(", ")})`;
          this.options.fail(null === rk.lastLoss ? Yk : `${Yk} (last loss: ${rk.lastLoss})`)
        }
      }
      lose(kk, Rk, jk) {
        console.warn(`[bloxd-wasm-client] meshing worker ${kk} was lost: ${Rk}`), this.endWorker(kk), this.slots[kk].lastLoss = Rk, this.stopped || (jk ? jk() : this.options.onWorkerLost(Rk), this.tellLost(kk), this.restart(kk))
      }
      failStart(kk, Rk) {
        this.slots[kk].lastLoss = Rk, this.options.onWorkerLost(Rk), this.restart(kk)
      }
      restart(kk) {
        const Rk = this.slots[kk],
          jk = Rk.startsWithoutResult,
          rk = jk < hQ.length ? hQ[jk] : 0;
        0 !== rk ? Rk.restartTimer = setTimeout((() => {
          Rk.restartTimer = null, this.start(kk)
        }), rk) : this.start(kk)
      }
      endWorker(kk) {
        var Rk, jk, rk;
        const Yk = this.slots[kk];
        OQ(Yk), null === (Rk = Yk.worker) || void 0 === Rk || Rk.terminate(), Yk.worker = null, Yk.heapRetries = 0, null === (jk = (rk = this.options).onMemoryGone) || void 0 === jk || jk.call(rk, kk)
      }
      tellLost(kk) {
        const Rk = this.slots[kk];
        Rk.started && (Rk.started = !1, this.options.write(0, Yr.Sd.WorkerLost, 0, kk, 0, eQ))
      }
      buffer(kk) {
        var Rk;
        return null !== (Rk = this.pooled(kk)) && void 0 !== Rk ? Rk : new ArrayBuffer(Math.max(16384, kk))
      }
      pooled(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = -1;
        for (let Yk = 0; Yk < this.pool.length; Yk++) {
          const rk = this.pool[Yk].byteLength;
          rk >= kk && (jk < 0 || (Rk ? rk > this.pool[jk].byteLength : rk < this.pool[jk].byteLength)) && (jk = Yk)
        }
        if (jk < 0) return null;
        const rk = this.pool[jk];
        return this.pool[jk] = this.pool[this.pool.length - 1], this.pool.pop(), rk
      }
      recycle(kk) {
        this.pool.length < 4 * this.slots.length && kk.byteLength > 0 && kk.byteLength <= 1048576 && this.pool.push(kk)
      }
    }

    function OQ(kk) {
      var Rk;
      null === (Rk = kk.watch) || void 0 === Rk || Rk.cancel(), kk.watch = null
    }

    function MQ(kk) {
      null !== kk.restartTimer && (clearTimeout(kk.restartTimer), kk.restartTimer = null)
    }
    var kw = jk(41631),
      Rw = jk(41654),
      jw = jk(44114),
      rw = jk(44122),
      Yw = (jk(41676), jk(41380)),
      Qw = jk(44125),
      ww = jk(41788);

    function Tw(kk) {
      const Rk = new Uint8Array(kk.length >> 2);
      for (let jk = 0; jk < Rk.length; jk++) Rk[jk] = kk[4 * jk + 3];
      return Rk
    }
    async function yw(kk) {
      const Rk = await (0, Qw.i)(kk);
      try {
        const {
          width: kk,
          height: jk,
          pixels: rk
        } = (0, ww.o)(Rk);
        return {
          width: kk,
          height: jk,
          alpha: Tw(rk)
        }
      } finally {
        Rk.close()
      }
    }
    class Uw {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yw;
        this.session = kk, this.sources = Rk, this.warn = jk, this.load = rk, this.nextPoll = 0, this.dE = !1, this.warned = new Set
      }
      drain(kk) {
        if (kk < this.nextPoll) return;
        this.nextPoll = kk + 250;
        const Rk = this.session.sunShadowWantedTextures();
        if (Rk)
          for (let jk = 0; jk + 1 < Rk.length; jk += 2) this.hand(Rk[jk], Rk[jk + 1]);
        for (const jk of this.session.takeSunShadowWarnings()) this.warn(jk)
      }
      dispose() {
        this.dE = !0
      }
      async hand(kk, Rk) {
        var jk, rk, Yk, Qk, wk;
        let Tk, ck = null;
        try {
          if (ck = await this.sources.blockImageUrl(kk), null === ck) throw new Error(`block image ${kk} has no URL`);
          Tk = await this.load(ck)
        } catch (Uk) {
          var yk;
          const Rk = null !== (yk = ck) && void 0 !== yk ? yk : `block image ${kk}`;
          this.warned.has(Rk) || (this.warned.add(Rk), this.warn(`sun shadow plane texture ${Rk} didn't load: its blocks cast no shadow`, Uk))
        }
        this.dE || this.session.setSunShadowTexture(kk, Rk, null !== (jk = null === (rk = Tk) || void 0 === rk ? void 0 : rk.width) && void 0 !== jk ? jk : 0, null !== (Yk = null === (Qk = Tk) || void 0 === Qk ? void 0 : Qk.height) && void 0 !== Yk ? Yk : 0, null === (wk = Tk) || void 0 === wk ? void 0 : wk.alpha)
      }
    }
    var Aw = jk(41528),
      Cw = jk(41760),
      Ew = jk(44162),
      Gw = jk(44169),
      Lw = jk(41772),
      Dw = jk(41768),
      bw = jk(44177),
      Bw = jk(41781),
      Iw = jk(39181),
      dw = jk(38925),
      lw = jk(2385);
    const Sw = 33177600,
      qw = 3e4;
    let nw = !1;

    function Kw(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Yk = 1,
        type: Qk = "image/png",
        quality: wk
      } = rk;
      return kk.oA() ? nw ? Promise.reject(new Error("A screenshot is already being taken")) : (nw = !0, new Promise(((rk, Tk) => {
        let ck, yk = 2,
          Uk = null;
        const Ak = () => {
          var Rk;
          nw = !1, null === (Rk = Uk) || void 0 === Rk || Rk(), clearTimeout(ck);
          try {
            kk.restoreSize()
          } catch (jk) {
            console.error("A screenshot couldn't size the canvas back", jk)
          }
        };
        ck = setTimeout((() => {
          Ak(), Tk(new Error("No frame was drawn to capture"))
        }), qw);
        try {
          const rk = function(kk, Rk, jk) {
            const rk = Math.max(1, kk),
              Yk = Math.max(1, Rk),
              Qk = Math.min(1, jk / Math.max(rk, Yk), Math.sqrt(Sw / (rk * Yk)));
            return {
              width: Math.max(1, Math.floor(rk * Qk)),
              height: Math.max(1, Math.floor(Yk * Qk))
            }
          }(Rk, jk, kk.maxTextureSize);
          kk.resize(rk.width, rk.height, Yk * rk.width / Math.max(1, Rk))
        } catch (Ck) {
          return Ak(), void Tk(Ck)
        }
        Uk = kk.onFrameDrawn((() => {
          if (yk--, yk > 0) return;
          const {
            canvas: Rk
          } = kk, jk = {
            width: Rk.width,
            height: Rk.height
          };
          try {
            "toBlob" in Rk ? Rk.toBlob((kk => {
              kk ? rk({
                blob: kk,
                ...jk
              }) : Tk(new Error("The canvas gave no image"))
            }), Qk, wk) : Rk.convertToBlob({
              type: Qk,
              quality: wk
            }).then((kk => {
              rk({
                blob: kk,
                ...jk
              })
            }), Tk)
          } catch (Ck) {
            Tk(Ck)
          } finally {
            Ak()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const aw = 8192,
      pw = new Set;
    const zw = new Set([...dw.c, "sceneDownload"]);

    function Fw(kk) {
      return {
        tools: zw,
        async downloadScene(Rk, jk) {
          let {
            width: rk,
            height: Yk,
            colouring: Qk
          } = jk;
          "screenshot" === Rk && null === Qk ? await async function(kk, Rk, jk) {
            try {
              const rk = await Kw(kk, Rk, jk);
              (0, lw.c)(rk.blob, `bloxd-screenshot-${rk.width}x${rk.height}-${Date.now()}.png`)
            } catch (rk) {
              console.error("Error taking screenshot:", rk)
            }
          }(kk, rk, Yk): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (Rk, jk, rk) => Kw(kk, Rk, jk, rk),
        snapshotNextFrame: () => function(kk) {
          return kk.oA() ? new Promise(((Rk, jk) => {
            let rk;
            const Yk = kk.onFrameDrawn((() => {
              Yk(), clearTimeout(rk), createImageBitmap(kk.canvas).then(Rk, jk)
            }));
            rk = setTimeout((() => {
              Yk(), jk(new Error("No frame was drawn to take"))
            }), qw)
          })) : Promise.reject(new Error("No game is drawing"))
        }(kk)
      }
    }
    var Hw = jk(41548),
      Zw = jk(43998);
    const ow = [1e3, 4e3],
      tw = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Xw(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tw,
        jk = 0,
        rk = !1,
        Yk = null,
        Qk = () => {};
      const wk = () => {
        const Rk = new AbortController;
        Yk = Rk, kk.showScreen(Rk.signal).then((kk => {
          Rk.signal.aborted || (Yk === Rk && (Yk = null), rk ||= !kk, Qk())
        }))
      };
      let Tk = 0;
      try {
        for (; Tk < Rk.length;) {
          null === Yk && wk();
          const ck = new AbortController;
          if (Qk = () => {
              ck.abort()
            }, await kk.sleep(Rk[Tk], ck.signal), rk) return {
            picked: null,
            tries: jk,
            gaveUp: !1
          };
          ck.signal.aborted || Tk++, jk++;
          const yk = await kk.repick();
          if (rk) return {
            picked: null,
            tries: jk,
            gaveUp: !1
          };
          if (null !== yk) return {
            picked: yk,
            tries: jk,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: jk,
          gaveUp: !0
        }
      } finally {
        (() => {
          var kk;
          null === (kk = Yk) || void 0 === kk || kk.abort(), Yk = null
        })()
      }
    }
    var xw = jk(44186);
    const Jw = new Uint8Array(0);
    let Nw = null;

    function vw(kk) {
      return {
        aux: Yr.ec.AdStart | (kk ? Yr.ec.PreventMovement : 0),
        payload: Jw
      }
    }
    var fw = jk(38841),
      iw = jk(5876),
      Vw = jk(993),
      sw = jk(6018);
    class uw {
      constructor(kk) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / kk
      }
      skips(kk, Rk) {
        const jk = kk - this.lastSeenMs;
        if (this.lastSeenMs = kk, !Rk) return this.dueMs = -1 / 0, !1;
        const rk = jk > 0 && jk <= 50 ? jk / 2 : 0;
        return kk < this.dueMs - rk || (this.dueMs = kk - this.dueMs > this.intervalMs ? kk + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Pw = "__bloxdSceneCapture";
    var mw = jk(5722),
      hw = jk(5727),
      gw = jk(41612),
      ew = jk(5907);
    const Ww = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Ow = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var Mw = jk(44193);
    class kT {
      constructor(kk) {
        var Rk, jk;
        this.host = kk, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((kk => {
          this.landRequest = kk
        })), this.follow = kk => {
          let Rk = kk;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const kk = null === this.requested && null !== Rk;
            var jk;
            kk && (null === (jk = Rk) || void 0 === jk || jk(null));
            const rk = await this.landing;
            var Yk;
            null === rk && kk || (null === (Yk = Rk) || void 0 === Yk || Yk(rk))
          })), () => {
            Rk = null
          }
        }, this.startRead = (jk = kk.store, jk.keys().then((kk => ({
          own: kk.includes(er.b),
          oneShot: kk.includes(er.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((kk => {
          let {
            own: Rk,
            oneShot: jk
          } = kk;
          this.oneShotStored = jk, (Rk || jk) && this.request()
        })), this.channel = (null !== (Rk = kk.openChannel) && void 0 !== Rk ? Rk : er.x)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var kk;
        if (null !== this.requested) return this.requested;
        null === (kk = this.channel) || void 0 === kk || kk.close(), this.channel = null;
        const Rk = this.oneShotStored;
        return this.requested = function(kk, Rk, jk) {
          return new Promise((Rk => {
            Rk(kk())
          })).catch((kk => (null !== Rk && (0, er.r)(Rk), jk(kk), null)))
        }((() => this.host.load(Rk).then((kk => (kk.setGamePackConfirm(this.confirm), this.landed = kk, kk)))), Rk ? this.host.store : null, this.host.lA), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var kk;
          return null !== (kk = this.requested) && void 0 !== kk ? kk : null
        }))
      }
      setGamePackConfirm(kk) {
        var Rk;
        this.confirm = kk, null === (Rk = this.landed) || void 0 === Rk || Rk.setGamePackConfirm(kk)
      }
    }
    var RT = jk(41415),
      jT = jk(41627),
      rT = jk(1074),
      YT = jk(5987),
      QT = jk(41349);
    const wT = 6e4;
    let TT = !1,
      cT = null,
      yT = null,
      UT = {};

    function AT(kk) {
      TT ? null === kk && null !== yT && (UT = CT(yT), yT = null) : cT = kk
    }

    function CT(kk) {
      const Rk = kk.peakBytes();
      return {
        ...null !== Rk && {
          footprintPeakMiB: Number((0, QT.f)(Rk))
        },
        footprintBudgetMiB: kk.snapshot().footprintBudgetMiB
      }
    }

    function ET(kk, Rk, jk) {
      const {
        stats: rk
      } = kk;
      return {
        slot: kk.slot,
        workers: Rk,
        live: kk.live ? 1 : 0,
        launches: kk.launches,
        builds: kk.builds,
        buildMs: Math.round(kk.buildMs),
        wasmMemoriesBefore: kk.wasmMemoriesBefore,
        memoryMiB: Number((0, QT.f)(rk.memoryBytes)),
        initialMiB: Number((0, QT.f)(rk.initialBytes)),
        upFrontMiB: Number((0, QT.f)(rk.grownBytes.upFront)),
        onDemandGrows: rk.grows.onDemand + rk.grows.onDemandInFrame,
        onDemandMiB: Number((0, QT.f)(rk.grownBytes.onDemand + rk.grownBytes.onDemandInFrame)),
        reservesRefused: rk.reservesRefused,
        allocationsRefused: rk.allocationsRefused,
        ...jk
      }
    }

    function GT(kk) {
      const Rk = (0, YT.b)();
      if (TT || null === Rk) return;
      TT = !0, yT = cT, cT = null;
      const jk = kk();
      setTimeout((() => {
        const rk = null !== yT ? CT(yT) : UT;
        yT = null;
        const Yk = null !== jk && void 0 !== jk ? jk : kk();
        if (null === Yk) return;
        const Qk = function(kk) {
          var Rk, jk, rk, Yk;
          const Qk = (0, rT.f)(kk);
          if (null !== Qk) return String(parseInt(Qk, 10));
          const wk = Math.max(parseInt(null !== (Rk = null === (jk = /\bVersion\/(\d+)/.exec(kk)) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : "0", 10), parseInt(null !== (rk = null === (Yk = /\bOS (\d+)_/.exec(kk)) || void 0 === Yk ? void 0 : Yk[1]) && void 0 !== rk ? rk : "0", 10));
          return wk > 0 ? String(wk) : "unknown"
        }(navigator.userAgent);
        for (const kk of Yk.memoryReport()) {
          const jk = ET(kk, Yk.size, rk);
          console.info(`[bloxd-wasm-client] model worker memory (${Rk}) ${JSON.stringify(jk)}`), (0, Bk.logClientMeasurement)("model_worker_memory", jk, {
            client: "wasm",
            arm: Rk,
            iosVersion: Qk
          })
        }
      }), wT)
    }
    var LT = jk(6958),
      DT = jk(41852),
      bT = jk(44202);
    const BT = Qr.kb + 1,
      IT = 4096 * BT;
    class dT {
      constructor(kk, Rk) {
        this.log = kk, this.take = Rk, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(kk, Rk) {
        const jk = this.take();
        for (let Yk = Qr.hb; Yk + Qr.kb <= jk.length; Yk += Qr.kb) this.hold(jk, Yk, kk);
        if (jk.length >= Qr.hb && jk[0] > 0) {
          const Rk = new Array(Qr.kb).fill(0);
          Rk[0] = -1, Rk[4] = jk[0], this.hold(Rk, 0, kk)
        }
        const rk = this.held;
        if (Rk || !(rk.length < IT)) {
          for (let Rk = 0; Rk < rk.length; Rk += BT) this.feed(Rk, kk);
          rk.length = 0, Rk && this.log.frame(kk)
        }
      }
      hold(kk, Rk, jk) {
        for (let rk = Rk; rk < Rk + Qr.kb; rk++) this.held.push(kk[rk]);
        this.held.push(jk)
      }
      feed(kk, Rk) {
        var jk;
        const rk = this.held,
          Yk = (0, bT.e)(rk[kk + 1], rk[kk + 2], rk[kk + 3]),
          Qk = rk[kk + 4],
          wk = rk[kk + Qr.kb],
          [Tk, ck, yk] = [rk[kk + 5], rk[kk + 5 + 1], rk[kk + 5 + 2]];
        switch (rk[kk]) {
          case Qr.Vb.Edit:
            this.log.edit(Yk, wk);
            break;
          case Qr.Vb.Sent:
            this.latest.set(Yk, Qk), this.log.sent(Yk, Qk, Tk, ck, yk, null !== (jk = this.unshown.get(Yk)) && void 0 !== jk ? jk : bT.d, wk);
            break;
          case Qr.Vb.Done: {
            this.log.received(Qk, Tk / 1e3, wk);
            const kk = this.unshown.get(Yk);
            void 0 === kk ? this.unshown.set(Yk, [Qk]) : kk.push(Qk);
            break
          }
          case Qr.Vb.Failed: {
            const kk = this.latest.get(Yk);
            void 0 !== kk && kk !== Qk ? this.log.reassign(Yk, Qk, kk, wk) : this.log.failed(Qk, wk), this.ended(Yk, Qk);
            break
          }
          case Qr.Vb.Shown:
            this.log.applied(Yk, Qk, Rk), this.ended(Yk, Qk);
            break;
          case Qr.Vb.Replaced:
            this.log.reassign(Yk, Qk, Tk, wk), this.ended(Yk, Qk);
            break;
          case Qr.Vb.Emptied: {
            const kk = 1 === Tk;
            this.log.emptied(Yk, kk, Rk);
            break
          }
          case -1:
            this.log.recordsLost(Qk);
            break;
          case Qr.Vb.Stale:
            this.log.stale(Yk, Tk, ck, yk, wk);
            break;
          case Qr.Vb.Audit:
            this.log.audited(Tk, ck, yk, wk);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${rk[kk]}`)
        }
      }
      ended(kk, Rk) {
        this.latest.get(kk) === Rk && this.latest.delete(kk);
        const jk = this.unshown.get(kk);
        if (void 0 === jk) return;
        const rk = jk.indexOf(Rk);
        rk >= 0 && jk.splice(rk, 1), 0 === jk.length && this.unshown.delete(kk)
      }
    }
    let lT = null;
    var ST = jk(6265);
    const qT = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      nT = new Set(["creativeFlat", "skyGrid"]);
    const KT = "its script failed",
      aT = "the block and item tables did not load",
      pT = new Uint8Array(0);
    class zT {
      constructor(kk) {
        this.options = kk, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== kk.module ? kk.write(0, Yr.Sd.WorldgenStarted, 0, 0, pT) : this.giveUp()
      }
      take(kk, Rk) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (kk === Yr.Ud.WorldgenSeed) {
            const kk = 0 === Rk.byteLength ? null : this.options.decodeSettings(Rk);
            null === kk ? this.release() : function(kk, Rk) {
              if ((null === kk || void 0 === kk ? void 0 : kk.byteLength) !== Rk.byteLength) return !1;
              for (let jk = 0; jk < kk.byteLength; jk++)
                if (kk[jk] !== Rk[jk]) return !1;
              return !0
            }(this.seed, Rk) || (this.seed = Rk.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: kk
            }, []), null !== kk ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (kk === Yr.Ud.Generate) {
          var jk;
          const kk = new DataView(Rk.buffer, Rk.byteOffset, Yr.Ld),
            rk = null !== (jk = this.pool.pop()) && void 0 !== jk ? jk : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: kk.getUint32(0, !0),
            x: kk.getInt32(4, !0),
            y: kk.getInt32(8, !0),
            z: kk.getInt32(12, !0),
            bytes: rk
          }, [rk])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Yr.Sd.WorldgenStarted, 0, 0, pT)))
      }
      stop() {
        var kk;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (kk = this.worker) || void 0 === kk || kk.terminate(), this.worker = null
      }
      post(kk, Rk) {
        var jk;
        null !== this.held ? this.held.push({
          message: kk,
          transfer: Rk
        }) : null === (jk = this.worker) || void 0 === jk || jk.postMessage(kk, Rk)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var kk, Rk, jk;
        this.endWatch(), null === (kk = this.worker) || void 0 === kk || kk.terminate(), this.worker = null, null === (Rk = (jk = this.options).onMemoryGone) || void 0 === Rk || Rk.call(jk)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((kk => {
          this.createWorker = kk, this.wanted && this.start()
        }), (kk => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(kk))
        })))
      }
      start() {
        const {
          module: kk
        } = this.options, Rk = this.createWorker;
        if (this.gone || null === kk || null === Rk) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let jk;
        this.startsWithoutResult++;
        try {
          jk = Rk()
        } catch (Yk) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Yk), this.lastLoss = `it did not start (${String(Yk)})`, void this.start()
        }
        this.worker = jk, jk.onmessage = kk => {
          let {
            data: Rk
          } = kk;
          this.worker === jk && this.onReply(jk, Rk)
        }, jk.onerror = kk => {
          kk.preventDefault(), this.worker === jk && this.lose(kk.message || KT)
        };
        try {
          jk.postMessage({
            type: "start",
            module: kk,
            zA: rk.e.zA
          })
        } catch (Yk) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Yk), this.lastLoss = `it could not be sent the module (${String(Yk)})`, jk.terminate(), this.worker = null, void this.start()
        }
        this.watch = new mQ.h(mQ.e, (kk => {
          this.lose((0, mQ.k)(kk), (() => {
            this.options.onStartTimeout(kk)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(kk, Rk) {
        switch (Rk.type) {
          case "started": {
            this.endWatch();
            const Rk = this.held;
            if (null === Rk) {
              this.coreWaits = !1, this.options.write(0, Yr.Sd.WorldgenStarted, 0, 0, pT);
              break
            }
            this.held = null;
            for (const {
                message: jk,
                transfer: rk
              }
              of Rk) kk.postMessage(jk, rk);
            break
          }
          case "lost":
            this.lose(Rk.reason);
            break;
          case "memory":
            var jk, rk;
            null === (jk = (rk = this.options).onMemoryStats) || void 0 === jk || jk.call(rk, Rk.stats);
            break;
          case "result":
            this.generated = !0, Rk.status !== Yr.ub.Trapped && (this.startsWithoutResult = 0), this.options.write(Rk.ticket, Yr.Sd.WorldgenResult, Rk.status, Rk.workerUs, new Uint8Array(Rk.bytes, 0, Rk.len)), this.recycle(Rk.bytes), Rk.spare && this.recycle(Rk.spare)
        }
      }
      lose(kk, Rk) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${kk}`), this.lastLoss = kk, this.endWorker(), this.gone || (Rk ? Rk() : this.options.onWorkerLost(kk, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Yr.Sd.WorldgenLost, Yr.Yd.Lost, 0, pT), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Yr.Sd.WorldgenLost, Yr.Yd.Gone, 0, pT)
      }
      endWatch() {
        var kk;
        null === (kk = this.watch) || void 0 === kk || kk.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: kk
            }
            of this.held) "generate" === kk.type && this.recycle(kk.bytes);
          this.held.length = 0
        }
      }
      recycle(kk) {
        this.pool.length < 16 && kk.byteLength > 0 && kk.byteLength <= 16384 && this.pool.push(kk)
      }
    }
    var FT = jk(44223),
      HT = jk(55),
      ZT = jk(3400),
      oT = jk(43941),
      tT = jk(44208),
      XT = jk(41693),
      xT = jk(44217);
    const JT = (kk, Rk) => kk.includes(Rk),
      NT = kk => {
        try {
          return kk()
        } catch {
          return !1
        }
      },
      vT = -1,
      fT = kk => {
        try {
          return kk()
        } catch {
          return vT
        }
      };

    function iT(kk, Rk) {
      return {
        probe: (jk, rk, Yk) => {
          try {
            return ((jk, rk, Yk) => {
              switch (jk) {
                case Yr.nc.StackCheck:
                  return Rk.stackCheck() ? 1 : 0;
                case Yr.nc.ConfirmMesh:
                  return Rk.confirmMesh();
                case Yr.nc.IndexPassReplaced:
                  return Rk.indexPassReplaced() ? 1 : 0;
                case Yr.nc.ProductSubChanged:
                  return Rk.productSubChanged() ? 1 : 0;
                case Yr.nc.RenderStatus:
                  return Rk.oU();
                case Yr.nc.Held:
                  return Rk.held();
                case Yr.nc.PlayerKilledSubs:
                  return Rk.playerKilledSubs();
                case Yr._: {
                  const jk = Rk.getComplete();
                  return null === jk ? 0 : (0, JQ.l)(JQ.z, JQ.sb, [jk, new JQ.c((0, JQ.L)(kk()), rk, Yk)]).written
                }
                default:
                  return 0
              }
            })(jk, rk, Yk)
          } catch {
            return Yr.hc
          }
        }
      }
    }
    class VT {
      constructor(kk) {
        this.write = kk, this.flagsWritten = 0, this.written = (0, JQ.p)(null)
      }
      vA(kk) {
        let {
          flags: Rk,
          values: jk
        } = kk;
        for (let rk = 0; rk < jk.length; rk++) this.value(jk[rk][0], jk[rk][1]);
        this.setFlags(Rk | Yr.d.Ready)
      }
      value(kk, Rk) {
        this.written[kk] !== Rk && this.write(kk, Rk, 0) && (this.written[kk] = Rk)
      }
      setFlags(kk) {
        const Rk = kk & ~this.flagsWritten;
        0 !== Rk && this.write(Yr.h.Flags, Rk, Rk) && (this.flagsWritten |= Rk)
      }
      originStackHit() {
        return this.write(Yr.h.Flags, Yr.d.OriginStackHit, Yr.d.OriginStackHit)
      }
    }
    const sT = {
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
      uT = 1e3;
    let PT;
    const mT = ["length", 0, "c", 1, 2, "b", 241, void 0, 5, !1, 6, !0, 225, null, 3, "t", "c3RhY2", "cw==", 1e5, 136, 60, "s=", 4, "e", "a", 91, "d", 150, "string", "stack", "name", 249, 210, 154, 88, 75, 35, 64, 142, "Q", ".", 43, 82, "p", 7, 17, "o", "functi", "on", "l", 189, 242, 76, 33554432, 67108864, 239, 15, 198, "f", "R", 185, 158, "protot", "ype", "decode", "=", ";", 234, 10, 61, 220, " ", 161, 175, "2", "I=", "eTR5bm", "s", "v", 24, 1e3, "expire", ";path=", "/", "r", "D", "Bd", "chEven", "dispat", "w", "now", 92, "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "get", 104, "q", "k", "h", "pb", 117, "None", 21, 217, 11, "En", "tOverw", "ritten", "plete"];

    function hT() {}

    function gT() {
      gT = function() {}
    }
    PT = function(kk) {
      let Rk = arguments[mT[0]] > mT[3] && arguments[mT[3]] !== mT[7] ? arguments[mT[3]] : () => mT[13],
        jk = arguments[mT[0]] > mT[4] && arguments[mT[4]] !== mT[7] ? arguments[mT[4]] : mT[13],
        rk = arguments[mT[0]] > mT[14] && arguments[mT[14]] !== mT[7] ? arguments[mT[14]] : "";
      const Yk = window,
        Qk = (mT[1], JQ[mT[15]])("RXJyb3" + mT[75]),
        wk = (mT[1], JQ[mT[15]])(mT[16] + mT[21]),
        Tk = JQ.n,
        yk = (mT[1], JQ[mT[15]])(mT[16] + "tUcmFjZUxpbWl0"),
        Uk = (mT[1], JQ[mT[15]])("bmF0aXZl"),
        Ak = [(mT[1], JQ[mT[15]])("bWFpbi5qcw=="), (mT[1], JQ[mT[15]])("aW5kZXguanM="), (mT[1], JQ[mT[15]])("dXNlcnNjcmlwdA=="), (mT[1], JQ[mT[15]])("Y29udGVudC5q" + mT[17]), (mT[1], JQ[mT[15]])("b3B0aW9ucy5q" + mT[17]), (mT[1], JQ[mT[15]])("cG9wdXAuanM="), (mT[1], JQ[mT[15]])("LnVzZXIuanM="), (mT[1], JQ[mT[15]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Ck = function(kk) {
          let Rk = arguments[mT[0]] > mT[3] && arguments[mT[3]] !== mT[7] ? arguments[mT[3]] : mT[9];
          const jk = Yk[Qk],
            rk = jk;
          try {
            rk[yk] < mT[18] && (rk[yk] = mT[18])
          } catch {
            return mT[13]
          }
          const ck = !Rk && (mT[1], JQ[mT[59]])(jk);
          let Uk, Ck = "string" === typeof(Ek = (new jk)[wk]) ? Ek : `${Ek}`;
          var Ek;
          if (!ck) {
            const Lk = {},
              Dk = rk[Tk];
            typeof Dk === mT[47] + mT[48] && (mT[1], JQ[mT[49]])(Dk, jk, [Lk]), Uk = Lk[wk]
          }
          Rk && (Ck = (mT[1], HT[mT[2]])(Ck), typeof Uk === mT[28] && (Uk = (mT[1], HT[mT[2]])(Uk)));
          const Gk = kk ? Ak[mT[0]] : Ak[mT[0]] - mT[3];
          for (let bk = mT[1]; bk < Gk; bk++) {
            function Bk(...kk) {
              kk[mT[0]] = mT[1]
            }
            if ("gAFVfbJ" in hT && Bk(), JT(Ck, Ak[bk])) {
              function Ik(...kk) {
                gT(kk[mT[0]] = mT[1], kk[-mT[27]] = function(...kk) {
                  for (gT(kk[mT[0]] = mT[3], kk[mT[24]] = kk[mT[1]].length, kk[mT[5]] = [], kk[mT[25]] = mT[1], kk[mT[26]] = mT[1], kk[mT[1]].sort(((kk, Rk) => kk - Rk))), kk[mT[23]] = mT[1]; kk[mT[23]] < kk[mT[24]]; kk[mT[23]]++)
                    if (!(kk[mT[23]] > mT[1] && kk[mT[1]][kk[mT[23]]] === kk[mT[1]][kk[mT[23]] - mT[3]]))
                      for (gT(kk[mT[25]] = kk[mT[23]] + mT[3], kk[mT[26]] = kk[mT[24]] - mT[3]); kk[mT[25]] < kk[mT[26]];)
                        if (kk[mT[1]][kk[mT[23]]] + kk[mT[1]][kk[mT[25]]] + kk[mT[1]][kk[mT[26]]] < mT[1]) kk[mT[25]]++;
                        else if (kk[mT[1]][kk[mT[23]]] + kk[mT[1]][kk[mT[25]]] + kk[mT[1]][kk[mT[26]]] > mT[1]) kk[mT[26]]--;
                  else {
                    for (kk[mT[5]].push([kk[mT[1]][kk[mT[23]]], kk[mT[1]][kk[mT[25]]], kk[mT[1]][kk[mT[26]]]]); kk[mT[25]] < kk[mT[26]] && kk[mT[1]][kk[mT[25]]] === kk[mT[1]][kk[mT[25]] + mT[3]];) kk[mT[25]]++;
                    for (; kk[mT[25]] < kk[mT[26]] && kk[mT[1]][kk[mT[26]]] === kk[mT[1]][kk[mT[26]] - mT[3]];) kk[mT[26]]--;
                    gT(kk[mT[25]]++, kk[mT[26]]--)
                  }
                  return kk[mT[5]]
                }, console.log(kk[-mT[27]]))
              }
              return "f0NqJp" in hT && Ik(), {
                [mT[29]]: Ck,
                [mT[30]]: Ak[bk]
              }
            }
            if (typeof Uk === mT[28] && JT(Uk, Ak[bk])) return {
              [mT[29]]: Uk,
              [mT[30]]: Ak[bk]
            }
          }
          return mT[13]
        },
        Ek = function(kk) {
          let Rk = arguments[mT[0]] > mT[3] && arguments[mT[3]] !== mT[7] ? arguments[mT[3]] : mT[9];
          return Ck(kk, Rk) !== mT[13]
        };
      let Gk = mT[13],
        Lk = mT[13],
        Dk = mT[13],
        bk = mT[13],
        Bk = mT[13],
        Ik = mT[13];
      const dk = (...kk) => {
        kk[mT[0]] = mT[3];
        try {
          function Rk(...kk) {
            gT(kk[mT[0]] = mT[1], kk[mT[24]] = function(...Rk) {
              return gT(Rk[mT[0]] = mT[3], Rk[mT[31]] = []), (Rk[mT[1]] === mT[3] || Rk[mT[1]] >= mT[22]) && kk[mT[5]](Rk[mT[31]], [], Rk[mT[1]], mT[1]), Rk[mT[31]]
            }, kk[mT[5]] = function(...Rk) {
              for (Rk[mT[0]] = mT[22], Rk[mT[24]] = Rk[mT[14]]; Rk[mT[24]] < Rk[mT[4]]; Rk[mT[24]]++) {
                if (Rk[mT[3]].length !== Rk[mT[24]]) return;
                for (Rk[mT[8]] = mT[1]; Rk[mT[8]] < Rk[mT[4]]; Rk[mT[8]]++) kk[mT[3]](Rk[mT[3]], [Rk[mT[24]], Rk[mT[8]]]) && (gT(Rk[mT[3]].push([Rk[mT[24]], Rk[mT[8]]]), kk[mT[5]](Rk[mT[1]], Rk[mT[3]], Rk[mT[4]], Rk[mT[24]] + mT[3])), Rk[mT[3]].length === Rk[mT[4]] && Rk[mT[1]].push(kk[mT[32]](Rk[mT[3]])), Rk[mT[3]].pop())
              }
            }, kk[mT[32]] = function(...kk) {
              for (gT(kk[mT[0]] = mT[3], kk[-mT[35]] = [], kk[-mT[34]] = kk[mT[1]].length), kk[-mT[33]] = mT[1]; kk[-mT[33]] < kk[-mT[34]]; kk[-mT[33]]++)
                for (kk[-mT[35]][kk[-mT[33]]] = "", kk[-mT[36]] = mT[1]; kk[-mT[36]] < kk[-mT[34]]; kk[-mT[36]]++) kk[-mT[35]][kk[-mT[33]]] += kk[mT[1]][kk[-mT[33]]][mT[3]] === kk[-mT[36]] ? mT[39] : mT[40];
              return kk[-mT[35]]
            }, kk[mT[3]] = function(...kk) {
              for (gT(kk[mT[0]] = mT[4], kk[mT[37]] = kk[mT[1]].length), kk[mT[5]] = mT[1]; kk[mT[5]] < kk[mT[37]]; kk[mT[5]]++) {
                if (kk[mT[1]][kk[mT[5]]][mT[1]] === kk[mT[3]][mT[1]] || kk[mT[1]][kk[mT[5]]][mT[3]] === kk[mT[3]][mT[3]]) return mT[9];
                if (Math.abs((kk[mT[1]][kk[mT[5]]][mT[1]] - kk[mT[3]][mT[1]]) / (kk[mT[1]][kk[mT[5]]][mT[3]] - kk[mT[3]][mT[3]])) === mT[3]) return mT[9]
              }
              return mT[11]
            }, console.log(kk[mT[24]]))
          }
          return "f24K1W" in hT && Rk(), kk[mT[1]]()
        } catch {
          return mT[11]
        }
      };
      let lk = mT[9];
      const Sk = () => {
          !lk && (mT[1], JQ[mT[89]])() && (lk = mT[11])
        },
        qk = (...kk) => {
          kk[mT[0]] = mT[3];
          try {
            return kk[mT[1]]()
          } catch {
            function Rk(...kk) {
              gT(kk[mT[0]] = mT[1], kk[mT[42]] = function(...Rk) {
                return gT(Rk[mT[0]] = mT[3], Rk[mT[24]] = []), (Rk[mT[1]] === mT[3] || Rk[mT[1]] >= mT[22]) && kk[mT[5]](Rk[mT[24]], [], Rk[mT[1]], mT[1]), Rk[mT[24]]
              }, kk[mT[5]] = function(...Rk) {
                for (Rk[mT[0]] = mT[22], Rk[mT[22]] = Rk[mT[14]]; Rk[mT[22]] < Rk[mT[4]]; Rk[mT[22]]++) {
                  if (Rk[mT[3]].length !== Rk[mT[22]]) return;
                  for (Rk[mT[8]] = mT[1]; Rk[mT[8]] < Rk[mT[4]]; Rk[mT[8]]++) kk[mT[4]](Rk[mT[3]], [Rk[mT[22]], Rk[mT[8]]]) && (gT(Rk[mT[3]].push([Rk[mT[22]], Rk[mT[8]]]), kk[mT[5]](Rk[mT[1]], Rk[mT[3]], Rk[mT[4]], Rk[mT[22]] + mT[3])), Rk[mT[3]].length === Rk[mT[4]] && Rk[mT[1]].push(kk[mT[26]](Rk[mT[3]])), Rk[mT[3]].pop())
                }
              }, kk[mT[26]] = function(...kk) {
                for (gT(kk[mT[0]] = mT[3], kk[mT[24]] = [], kk[mT[4]] = kk[mT[1]].length), kk[mT[14]] = mT[1]; kk[mT[14]] < kk[mT[4]]; kk[mT[14]]++)
                  for (kk[mT[24]][kk[mT[14]]] = "", kk[-mT[38]] = mT[1]; kk[-mT[38]] < kk[mT[4]]; kk[-mT[38]]++) kk[mT[24]][kk[mT[14]]] += kk[mT[1]][kk[mT[14]]][mT[3]] === kk[-mT[38]] ? mT[39] : mT[40];
                return kk[mT[24]]
              }, kk[mT[4]] = function(...kk) {
                for (gT(kk[mT[0]] = mT[4], kk[-mT[41]] = kk[mT[1]].length), kk[mT[14]] = mT[1]; kk[mT[14]] < kk[-mT[41]]; kk[mT[14]]++) {
                  if (kk[mT[1]][kk[mT[14]]][mT[1]] === kk[mT[3]][mT[1]] || kk[mT[1]][kk[mT[14]]][mT[3]] === kk[mT[3]][mT[3]]) return mT[9];
                  if (Math.abs((kk[mT[1]][kk[mT[14]]][mT[1]] - kk[mT[3]][mT[1]]) / (kk[mT[1]][kk[mT[14]]][mT[3]] - kk[mT[3]][mT[3]])) === mT[3]) return mT[9]
                }
                return mT[11]
              }, console.log(kk[mT[42]]))
            }
            return "Zv0fix" in hT && Rk(), mT[7]
          }
        },
        nk = (...kk) => {
          kk[mT[0]] = mT[3];
          try {
            return kk[mT[1]](), mT[11]
          } catch {
            return mT[9]
          }
        },
        Kk = (mT[1], JQ[mT[15]])("a29qbzYzb25i"),
        ak = (mT[1], JQ[mT[43]])(mT[13]);
      let pk = mT[13],
        zk = mT[9],
        Fk = mT[9];
      const Hk = (mT[1], JQ[mT[43]])(mT[13]);
      let Zk = mT[1];
      const tk = (mT[1], JQ[mT[43]])(mT[13]);
      let Xk = mT[1];
      const xk = (mT[1], JQ[mT[43]])(mT[13]);
      let Jk = mT[9],
        Nk = mT[9];
      const vk = (...Rk) => {
          if (Rk[mT[0]] = mT[4], Rk[mT[1]] === kk) return void(pk === mT[13] ? pk = typeof Rk[mT[3]] === mT[97] ? Rk[mT[3]] : -mT[3] : zk = mT[11]);
          const jk = ak[Rk[mT[1]]];
          if (!Rk[mT[3]]) return void(jk && (Fk = mT[11]));
          if (Rk[mT[1]] !== Kk) return void(ak[Rk[mT[1]]] = Rk[mT[3]]);
          ak[Rk[mT[1]]] = mT[11];
          const rk = typeof Rk[mT[3]] === mT[28] ? Rk[mT[3]] : "" + Rk[mT[3]];
          if (xk[rk]) {
            function Yk(...kk) {
              var Rk;
              gT(kk[mT[0]] = mT[1], Rk = function(...kk) {
                gT(kk[mT[0]] = mT[3], this.capacity = kk[mT[1]], this.length = mT[1], this.map = {}, this.head = mT[13], this.tail = mT[13])
              }, Rk.prototype.get = function(...kk) {
                var Rk;
                return gT(kk[mT[0]] = mT[3], Rk = this.map[kk[mT[1]]]), Rk ? (this.remove(Rk), this.insert(Rk.key, Rk.val), Rk.val) : -mT[3]
              }, Rk.prototype.put = function(...kk) {
                gT(kk[mT[0]] = mT[4], this.map[kk[mT[1]]] ? (this.remove(this.map[kk[mT[1]]]), this.insert(kk[mT[1]], kk[mT[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk[mT[1]], kk[mT[3]])) : (this.insert(kk[mT[1]], kk[mT[3]]), this.length++))
              }, Rk.prototype.remove = function(...kk) {
                gT(kk[mT[0]] = mT[3], kk[mT[24]] = kk[mT[1]].prev, kk[mT[4]] = kk[mT[1]].next), kk[mT[4]] && (kk[mT[4]].prev = kk[mT[24]]), kk[mT[24]] && (kk[mT[24]].next = kk[mT[4]]), this.head === kk[mT[1]] && (this.head = kk[mT[4]]), this.tail === kk[mT[1]] && (this.tail = kk[mT[24]]), delete this.map[kk[mT[1]].key]
              }, Rk.prototype.insert = function(...kk) {
                gT(kk[mT[0]] = mT[4], kk[mT[24]] = new List(kk[mT[1]], kk[mT[3]]), this.tail ? (this.tail.next = kk[mT[24]], kk[mT[24]].prev = this.tail, this.tail = kk[mT[24]]) : (this.tail = kk[mT[24]], this.head = kk[mT[24]]), this.map[kk[mT[1]]] = kk[mT[24]])
              }, console.log(Rk))
            }
            "vTyii6" in hT && Yk()
          } else if ((mT[1], FT[mT[77]])(rk)) Nk = mT[11];
          else if ((mT[1], FT[mT[78]])(rk)) {
            function Qk(...kk) {
              gT(kk[mT[0]] = mT[1], kk[mT[45]] = function(...kk) {
                for (gT(kk[mT[0]] = mT[3], kk[mT[24]] = kk[mT[1]].length, kk[mT[5]] = [], kk[-mT[44]] = mT[1]), kk[mT[26]] = mT[1]; kk[mT[26]] < kk[mT[24]]; kk[mT[26]]++) kk[mT[5]].push(kk[mT[26]] !== mT[1] && kk[mT[1]][kk[mT[26]]] > kk[mT[1]][kk[mT[26]] - mT[3]] ? kk[mT[5]][kk[mT[26]] - mT[3]] + mT[3] : mT[3]);
                for (kk[mT[23]] = kk[mT[24]] - mT[3]; kk[mT[23]] >= mT[1]; kk[mT[23]]--) kk[mT[23]] !== kk[mT[24]] - mT[3] && kk[mT[1]][kk[mT[23]]] > kk[mT[1]][kk[mT[23]] + mT[3]] && (kk[mT[5]][kk[mT[23]]] = Math.max(kk[mT[5]][kk[mT[23]]], kk[mT[5]][kk[mT[23]] + mT[3]] + mT[3])), kk[-mT[44]] += kk[mT[5]][kk[mT[23]]];
                return kk[-mT[44]]
              }, console.log(kk[mT[45]]))
            }
            "epJR_Rx" in hT && Qk(), Zk < 8 ? gT(xk[rk] = mT[11], Hk[Zk++] = rk, Jk ||= (mT[1], FT[mT[46]])(rk)) : !Jk && (mT[1], FT[mT[46]])(rk) && gT(xk[rk] = mT[11], Hk[8 - mT[3]] = rk, Jk = mT[11])
          } else {
            function wk(...kk) {
              kk[mT[0]] = mT[1]
            }
            "SEwxP8" in hT && wk(), Xk < 4 && gT(xk[rk] = mT[11], tk[Xk++] = rk)
          }
        },
        fk = (mT[1], ZT[mT[103]])(kk),
        ik = fk ? fk.replaced : (() => {
          try {
            return Yk[kk]
          } catch {
            return mT[7]
          }
        })();
      if (nk((() => {
          Yk[kk] = vk
        })), typeof ik === mT[47] + mT[48]) {
        const kk = ik;
        nk((() => {
          kk(vk)
        }))
      }
      if (fk) {
        const Rk = fk.reports;
        nk((() => {
          for (const jk in Rk)(mT[1], JQ[mT[49]])(JQ[mT[85]], Rk, [jk]) && jk !== kk && vk(jk, Rk[jk])
        }))
      }
      const Vk = fk ? mT[4] : mT[3];
      let sk = mT[9];
      const uk = (...Rk) => (Rk[mT[0]] = mT[1], "WpO8af" in hT && function(...kk) {
          gT(kk[mT[0]] = mT[1], kk[mT[24]] = function(...kk) {
            for (gT(kk[mT[0]] = mT[3], kk[-mT[50]] = kk[mT[1]].length, kk[mT[5]] = [], kk[mT[2]] = mT[1], kk[mT[22]] = mT[1], kk[mT[1]].sort(((kk, Rk) => kk - Rk))), kk[-mT[6]] = mT[1]; kk[-mT[6]] < kk[-mT[50]]; kk[-mT[6]]++)
              if (!(kk[-mT[6]] > mT[1] && kk[mT[1]][kk[-mT[6]]] === kk[mT[1]][kk[-mT[6]] - mT[3]]))
                for (gT(kk[mT[2]] = kk[-mT[6]] + mT[3], kk[mT[22]] = kk[-mT[50]] - mT[3]); kk[mT[2]] < kk[mT[22]];)
                  if (kk[mT[1]][kk[-mT[6]]] + kk[mT[1]][kk[mT[2]]] + kk[mT[1]][kk[mT[22]]] < mT[1]) kk[mT[2]]++;
                  else if (kk[mT[1]][kk[-mT[6]]] + kk[mT[1]][kk[mT[2]]] + kk[mT[1]][kk[mT[22]]] > mT[1]) kk[mT[22]]--;
            else {
              for (kk[mT[5]].push([kk[mT[1]][kk[-mT[6]]], kk[mT[1]][kk[mT[2]]], kk[mT[1]][kk[mT[22]]]]); kk[mT[2]] < kk[mT[22]] && kk[mT[1]][kk[mT[2]]] === kk[mT[1]][kk[mT[2]] + mT[3]];) kk[mT[2]]++;
              for (; kk[mT[2]] < kk[mT[22]] && kk[mT[1]][kk[mT[22]]] === kk[mT[1]][kk[mT[22]] - mT[3]];) kk[mT[22]]--;
              gT(kk[mT[2]]++, kk[mT[22]]--)
            }
            return kk[mT[5]]
          }, console.log(kk[mT[24]]))
        }(), zk ? mT[11] : (gT(Rk[mT[51]] = mT[9], sk = !nk((() => {
          Rk[mT[51]] = Yk[kk] !== vk
        }))), Rk[mT[51]])),
        Pk = dk(((...Rk) => {
          Rk[mT[0]] = mT[1], "LrBbmJ" + mT[23] in hT && function(...kk) {
            gT(kk[mT[0]] = mT[1], kk[-mT[52]] = function(...kk) {
              for (gT(kk[mT[0]] = mT[3], kk[mT[3]] = kk[mT[1]].length, kk[mT[5]] = [], kk[mT[2]] = mT[1]), kk[mT[26]] = mT[1]; kk[mT[26]] < kk[mT[3]]; kk[mT[26]]++) kk[mT[5]].push(kk[mT[26]] !== mT[1] && kk[mT[1]][kk[mT[26]]] > kk[mT[1]][kk[mT[26]] - mT[3]] ? kk[mT[5]][kk[mT[26]] - mT[3]] + mT[3] : mT[3]);
              for (kk[mT[23]] = kk[mT[3]] - mT[3]; kk[mT[23]] >= mT[1]; kk[mT[23]]--) kk[mT[23]] !== kk[mT[3]] - mT[3] && kk[mT[1]][kk[mT[23]]] > kk[mT[1]][kk[mT[23]] + mT[3]] && (kk[mT[5]][kk[mT[23]]] = Math.max(kk[mT[5]][kk[mT[23]]], kk[mT[5]][kk[mT[23]] + mT[3]] + mT[3])), kk[mT[2]] += kk[mT[5]][kk[mT[23]]];
              return kk[mT[2]]
            }, console.log(kk[-mT[52]]))
          }();
          const jk = (mT[1], JQ.V)(Yk, kk);
          return (jk === mT[13] || jk === void mT[1] ? void mT[1] : jk.configurable) !== mT[9] || typeof jk[mT[100]] !== mT[47] + mT[48] || pk !== Vk
        })),
        mk = {},
        hk = (...kk) => {
          kk[mT[0]] = mT[1], "fvA21j" in hT && function(...kk) {
            function Rk(...kk) {
              return kk[mT[0]] = mT[3], kk[mT[1]][mT[3]] * mT[54] + (kk[mT[1]][mT[1]] < mT[1] ? mT[53] | kk[mT[1]][mT[1]] : kk[mT[1]][mT[1]])
            }

            function jk(...kk) {
              switch (kk[mT[0]] = mT[3], ((kk[mT[1]] & mT[53]) !== mT[1]) * mT[3] + (kk[mT[1]] < mT[1]) * mT[4]) {
                case mT[1]:
                  return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])];
                case mT[3]:
                  return [kk[mT[1]] % mT[53] - mT[53], Math.trunc(kk[mT[1]] / mT[54]) + mT[3]];
                case mT[4]:
                  return [((kk[mT[1]] + mT[53]) % mT[53] + mT[53]) % mT[53], Math.round(kk[mT[1]] / mT[54])];
                case mT[14]:
                  return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])]
              }
            }
            kk[mT[0]] = mT[1], gT(kk[mT[24]] = Rk([mT[4], mT[22]]), kk[-mT[55]] = Rk([mT[3], mT[4]]), kk[mT[56]] = kk[mT[24]] + kk[-mT[55]], kk[mT[26]] = kk[mT[56]] - kk[-mT[55]], kk[mT[57]] = kk[mT[26]] * mT[4], kk[mT[58]] = kk[mT[57]] / mT[4], console.log(jk(kk[mT[56]])), console.log(jk(kk[mT[26]])), console.log(jk(kk[mT[57]])), console.log(jk(kk[mT[58]])))
          }();
          try {
            return navigator[mT[94] + "tSub"]
          } catch {
            return mk
          }
        },
        gk = hk(),
        ek = jk,
        Wk = ek === mT[13] ? ((...kk) => {
          kk[mT[0]] = mT[1];
          const Rk = mT[20];
          gT(kk[mT[24]] = mT[9], kk[mT[5]] = Rk - mT[3]);
          const jk = TextDecoder[mT[62] + mT[63]][mT[64]],
            rk = function() {
              if (kk[mT[5]]++, kk[mT[5]] === Rk) {
                function wk(...kk) {
                  kk[mT[0]] = mT[1]
                }
                if ("Fpkgah" + mT[59] in hT && wk(), NT(((...kk) => (kk[mT[0]] = mT[1], "zWiwQN" in hT && function(...kk) {
                    function Rk(...kk) {
                      return kk[mT[0]] = mT[3], kk[mT[1]][mT[3]] * mT[54] + (kk[mT[1]][mT[1]] < mT[1] ? mT[53] | kk[mT[1]][mT[1]] : kk[mT[1]][mT[1]])
                    }

                    function jk(...kk) {
                      switch (kk[mT[0]] = mT[3], ((kk[mT[1]] & mT[53]) !== mT[1]) * mT[3] + (kk[mT[1]] < mT[1]) * mT[4]) {
                        case mT[1]:
                          return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])];
                        case mT[3]:
                          return [kk[mT[1]] % mT[53] - mT[53], Math.trunc(kk[mT[1]] / mT[54]) + mT[3]];
                        case mT[4]:
                          return [((kk[mT[1]] + mT[53]) % mT[53] + mT[53]) % mT[53], Math.round(kk[mT[1]] / mT[54])];
                        case mT[14]:
                          return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])]
                      }
                    }
                    kk[mT[0]] = mT[1], gT(kk[mT[60]] = Rk([mT[4], mT[22]]), kk[mT[3]] = Rk([mT[3], mT[4]]), kk[mT[61]] = kk[mT[60]] + kk[mT[3]], kk[mT[14]] = kk[mT[61]] - kk[mT[3]], kk[mT[22]] = kk[mT[14]] * mT[4], kk[mT[8]] = kk[mT[22]] / mT[4], console.log(jk(kk[mT[61]])), console.log(jk(kk[mT[14]])), console.log(jk(kk[mT[22]])), console.log(jk(kk[mT[8]])))
                  }(), Ek(mT[9], mT[11]))))) {
                  function Tk(...kk) {
                    function Rk(...kk) {
                      return kk[mT[0]] = mT[3], kk[mT[1]][mT[3]] * mT[54] + (kk[mT[1]][mT[1]] < mT[1] ? mT[53] | kk[mT[1]][mT[1]] : kk[mT[1]][mT[1]])
                    }

                    function jk(...kk) {
                      switch (kk[mT[0]] = mT[3], ((kk[mT[1]] & mT[53]) !== mT[1]) * mT[3] + (kk[mT[1]] < mT[1]) * mT[4]) {
                        case mT[1]:
                          return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])];
                        case mT[3]:
                          return [kk[mT[1]] % mT[53] - mT[53], Math.trunc(kk[mT[1]] / mT[54]) + mT[3]];
                        case mT[4]:
                          return [((kk[mT[1]] + mT[53]) % mT[53] + mT[53]) % mT[53], Math.round(kk[mT[1]] / mT[54])];
                        case mT[14]:
                          return [kk[mT[1]] % mT[53], Math.trunc(kk[mT[1]] / mT[54])]
                      }
                    }
                    kk[mT[0]] = mT[1], gT(kk[mT[24]] = Rk([mT[4], mT[22]]), kk[mT[3]] = Rk([mT[3], mT[4]]), kk[mT[4]] = kk[mT[24]] + kk[mT[3]], kk[mT[26]] = kk[mT[4]] - kk[mT[3]], kk[mT[22]] = kk[mT[26]] * mT[4], kk[mT[58]] = kk[mT[22]] / mT[4], console.log(jk(kk[mT[4]])), console.log(jk(kk[mT[26]])), console.log(jk(kk[mT[22]])), console.log(jk(kk[mT[58]])))
                  }
                  "JDjeka" in hT && Tk(), kk[mT[24]] = mT[11]
                }
                kk[mT[5]] = mT[1]
              }
              for (var rk = arguments[mT[0]], Yk = new Array(rk), Qk = mT[1]; Qk < rk; Qk++) Yk[Qk] = arguments[Qk];
              return (mT[1], JQ[mT[49]])(jk, this, Yk)
            };
          return nk((() => {
            TextDecoder[mT[62] + mT[63]][mT[64]] = rk
          })), (...Rk) => {
            if (Rk[mT[0]] = mT[1], "UGpdkh" + mT[74] in hT && function(...kk) {
                kk[mT[0]] = mT[1]
              }(), kk[mT[24]]) {
              return "CNOdUs" in hT && (module.exports = async (kk = () => {
                throw new Error("No redacted path provided")
              }) => {
                const Rk = new Set(process.argv.slice(mT[4]));
                if (!Rk.has("--version")) {
                  if (Rk.size !== mT[3]) return mT[9];
                  if (!Rk.has("-v")) return mT[9]
                }
                return await (async () => void 0 === await kk() ? " (local)" : "")(), mT[11]
              }), mT[4]
            }
            return fT(((...kk) => (kk[mT[0]] = mT[1], "zIWpYoY" in hT && function(...kk) {
              function Rk() {}
              kk[mT[0]] = mT[1], gT(kk[mT[69]] = function(kk, jk) {
                var rk, Yk, Qk, wk, Tk, ck = mT[1];
                for (gT(rk = mT[1], Yk = new Rk(mT[1]), Qk = Yk, wk = kk, Tk = jk); wk !== mT[13] || Tk !== mT[13];) gT(rk = (wk ? wk.val : mT[1]) + (Tk ? Tk.val : mT[1]) + ck, ck = Math.floor(rk / mT[68]), Qk.next = new Rk(rk % mT[68]), Qk = Qk.next, wk = wk ? wk.next : mT[13], Tk = Tk ? Tk.next : mT[13]);
                return ck && (Qk.next = new Rk(ck)), Yk.next
              }, console.log(kk[mT[69]]))
            }(), TextDecoder[mT[62] + mT[63]][mT[64]] !== rk ? mT[10] : mT[1])))
          }
        })() : () => fT((() => ek[mT[92] + mT[93]]())),
        Ok = (mT[1], Gj[mT[43]])(),
        Mk = (mT[1], JQ[mT[43]])(mT[13]),
        kR = (mT[1], JQ[mT[43]])(mT[13]);
      let RR = mT[1],
        jR = mT[1],
        rR = mT[1];
      const YR = (mT[1], JQ[mT[43]])(mT[13]),
        QR = (mT[1], JQ[mT[43]])(mT[13]);
      let wR = mT[13],
        TR = (mT[1], JQ[mT[43]])(mT[13]);
      const cR = (...kk) => {
          gT(kk[mT[0]] = mT[4], Mk[RR] = kk[mT[1]], kR[RR] = kk[mT[3]], RR++)
        },
        yR = (...kk) => (kk[mT[0]] = mT[3], "pfbvhj" in hT && function(...kk) {
          kk[mT[0]] = mT[1]
        }(), kk[-mT[73]] = mT[7], (kk[-mT[73]] = (kR[kk[mT[1]]] ? QR : YR)[Mk[kk[mT[1]]]]) !== mT[13] && kk[-mT[73]] !== void mT[1] ? kk[-mT[73]] : -mT[3]),
        UR = (mT[1], JQ[mT[15]])("d2lvNjQz"),
        AR = (mT[1], JQ[mT[15]])("amtsa2plZndu"),
        CR = [
          [(mT[1], JQ[mT[15]])("aW9qZndlODNq"), mT[74]],
          [(mT[1], JQ[mT[15]])("a3Bq"), "4"],
          [(mT[1], JQ[mT[15]])("dXJocmZm"), "5"]
        ],
        ER = [
          [(mT[1], JQ[mT[15]])(mT[76] + mT[75]), mT[43]],
          [(mT[1], JQ[mT[15]])(mT[76] + "w="), mT[46]]
        ],
        GR = (mT[1], JQ[mT[15]])("eTR5bnM="),
        LR = (mT[1], JQ[mT[15]])("aHRleWpldA=="),
        DR = (mT[1], JQ[mT[15]])("c2RmbGpneGxmY2pr"),
        bR = [
          [(mT[1], JQ[mT[15]])("a3NhZmR1"), mT[84]],
          [(mT[1], JQ[mT[15]])("ZGZnYWFzZGFz"), mT[77]],
          [DR, mT[15]],
          [(mT[1], JQ[mT[15]])("bGFzZWRraGFz"), "u"],
          [(mT[1], JQ[mT[15]])("cW16ZjhrM24="), mT[24]]
        ],
        BR = [
          [GR, mT[78]],
          [LR, mT[102]],
          [(mT[1], JQ[mT[15]])("bmI3ZnEy"), mT[5]]
        ],
        IR = (mT[1], JQ[mT[15]])("bGtxM20="),
        dR = (mT[1], JQ[mT[15]])("bWtxN3" + mT[75]),
        lR = ["mk:tw", "mk:jf"],
        SR = ((...kk) => {
          kk[mT[0]] = mT[1];
          try {
            return kk[mT[24]] = mT[7], (kk[mT[24]] = Yk[(mT[1], JQ[mT[15]])("V2ViU29ja2V0")]) === mT[13] || kk[mT[24]] === void mT[1] ? void mT[1] : kk[mT[24]][mT[62] + mT[63]]
          } catch {
            function Rk(...kk) {
              kk[mT[0]] = mT[1]
            }
            return "CVF4vH" in hT && Rk(), mT[7]
          }
        })(),
        qR = ["send", "close", "addEventListener", "removeEventListener", mT[88] + mT[87] + mT[15]],
        nR = ["onmessage", "onopen", "onclos" + mT[23], "onerro" + mT[84]];
      let KR = mT[9];
      const aR = (...kk) => {
          kk[mT[0]] = mT[1];
          const jk = Rk();
          jk === mT[13] || KR || (KR = dk((() => {
            if (SR !== mT[7] && (mT[1], JQ.W)(jk) !== SR) return mT[11];
            for (let kk = mT[1]; kk < qR[mT[0]]; kk++)
              if ((mT[1], JQ[mT[49]])(JQ[mT[85]], jk, [qR[kk]])) return mT[11];
            for (let kk = mT[1]; kk < nR[mT[0]]; kk++)
              if (jk[nR[kk]] !== mT[13] && jk[nR[kk]] !== mT[7]) return mT[11];
            return mT[9]
          })))
        },
        pR = (mT[1], JQ[mT[15]])("RXZlbnQ=");
      let zR = Yr[mT[86]][mT[107]],
        FR = mT[1];
      const HR = () => FR++ === mT[8] ? (FR = mT[1], Ek(mT[9]) ? Yr[mT[26]].CheckFuncHit : mT[1]) : mT[1],
        ZR = (mT[1], JQ[mT[43]])(mT[13]),
        oR = rk[mT[0]];
      for (let ck = mT[1]; ck < oR; ck++) {
        const kk = (mT[1], JQ[mT[49]])(JQ.nb, rk, [ck]);
        ZR[ck] = kk >= 99 && kk <= 122 ? kk : mT[1]
      }
      const tR = (...kk) => {
          return kk[mT[0]] = mT[4], typeof kk[mT[1]] === mT[47] + mT[48] && (mT[1], JQ[mT[49]])(JQ.cb, kk[mT[3]], [(Rk = kk[mT[1]], (0, JQ.l)(JQ.B, Rk, []))]) !== mT[13];
          var Rk
        },
        XR = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        xR = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        JR = [
          [sT["Dispat" + mT[87] + mT[15]], () => !tR(EventTarget[mT[62] + mT[63]][mT[88] + mT[87] + mT[15]], XR)],
          [sT.PerformanceNow, () => !tR(performance[mT[90]], xR)],
          [sT["DateNo" + mT[89]], () => !tR(Date[mT[90]], xR)]
        ],
        NR = (mT[1], JQ[mT[43]])(mT[13]);
      let vR = mT[1];
      const fR = (mT[1], JQ[mT[43]])(mT[13]),
        iR = {
          stackCheck: (...kk) => {
            gT(kk[mT[0]] = mT[1], kk[-mT[91]] = mT[13]);
            const Rk = NT((() => (kk[-mT[91]] = Ck(mT[11]), kk[-mT[91]] !== mT[13])));
            return kk[-mT[91]] !== mT[13] && Gk === mT[13] && (Gk = (mT[1], xT[mT[15]])(kk[-mT[91]][mT[29]], kk[-mT[91]][mT[30]])), Rk
          },
          [mT[92] + mT[93]]: (...kk) => {
            kk[mT[0]] = mT[1];
            const Rk = Wk();
            if (Rk === mT[4]) return mT[4];
            if (ak[UR]) return mT[14];
            const jk = fT((() => Yk[AR] ? mT[22] : mT[1]));
            return jk !== mT[1] ? jk === mT[22] ? mT[22] : mT[1] : Rk === vT ? mT[1] : Rk === mT[10] ? mT[10] : (Sk(), rk = Function[mT[62] + mT[63]], Qk = mT[99], wk = (...kk) => (kk[mT[0]] = mT[3], kk[mT[1]].writable !== mT[11]), NT((() => {
              const kk = Object.getOwnPropertyDescriptor(rk, Qk);
              return void 0 !== kk && wk(kk)
            })) ? mT[44] : mT[1]);
            var rk, Qk, wk
          },
          indexPassReplaced: uk,
          [mT[94] + "tSubChanged"]: (...kk) => {
            if (kk[mT[0]] = mT[1], gk === mk || sk) return mT[9];
            const Rk = hk();
            return Rk !== mk && Rk !== gk
          },
          held: (...kk) => {
            gT(kk[mT[0]] = mT[1], kk[mT[24]] = oR);
            for (let Rk = mT[1]; Rk < JR[mT[0]] + vR; Rk++) {
              const jk = Rk < JR[mT[0]] ? JR[Rk] : NR[Rk - JR[mT[0]]];
              jk[mT[1]] < kk[mT[24]] && dk(jk[mT[3]]) && (kk[mT[24]] = jk[mT[1]])
            }
            return kk[mT[24]] < oR ? ZR[kk[mT[24]]] : mT[1]
          },
          oU: () => Ok ? Gj[mT[78]] : 8,
          [mT[95] + mT[96] + "Subs"]: (...kk) => {
            kk[mT[0]] = mT[1];
            const Rk = ck[mT[49]].lD[mT[95] + mT[96]];
            return typeof Rk === mT[97] && Rk > mT[1] ? Rk > mT[98] ? mT[98] : Rk : mT[1]
          },
          ["getCom" + mT[114]]: (...kk) => {
            gT(kk[mT[0]] = mT[1], kk[mT[24]] = mT[7], RR = mT[1]);
            for (let jk = mT[1]; jk < Zk; jk++) cR(Hk[jk], mT[11]);
            for (let jk = mT[1]; jk < CR[mT[0]]; jk++) ak[CR[jk][mT[1]]] && cR(CR[jk][mT[3]], mT[11]);
            const Rk = fT((() => JT(atob[mT[99]](), Uk) ? mT[1] : mT[3]));
            Rk === mT[3] && cR("g", mT[11]), Sk();
            const rk = Rk === vT ? vT : fT(((...kk) => {
              kk[mT[0]] = mT[1];
              const Rk = Object.getOwnPropertyDescriptor(window, "atob");
              return Rk === mT[7] ? vT : Rk[mT[100]] !== mT[7] ? mT[3] : mT[1]
            }));
            rk === mT[3] && cR(mT[58], mT[11]);
            const Yk = rk === vT;
            for (let jk = mT[1]; jk < ER[mT[0]] && !Yk; jk++) ak[ER[jk][mT[1]]] && cR(ER[jk][mT[3]], mT[11]);
            const Qk = RR > Zk;
            kk[-mT[101]] = mT[13], Zk === mT[1] && (Xk > mT[1] ? kk[-mT[101]] = tk[mT[1]] : Nk ? kk[-mT[101]] = "fp" : Qk || (kk[-mT[101]] = ak[GR] ? mT[78] : ak[LR] ? mT[102] : mT[13]));
            for (let jk = mT[1]; jk < bR[mT[0]] && !Yk; jk++) ak[bR[jk][mT[1]]] && cR(bR[jk][mT[3]], mT[11]);
            const wk = RR,
              Tk = (mT[1], XT[mT[2]])(),
              ck = Tk !== mT[13] && (mT[1], gR.j)(Tk);
            ck && !Yk && cR(Tk, mT[9]), Pk && cR("ix", mT[9]), Fk && cR("il", mT[9]);
            for (let jk = mT[1]; jk < Xk; jk++) cR(tk[jk], mT[11]);
            for (let jk = mT[1]; jk < BR[mT[0]]; jk++) ak[BR[jk][mT[1]]] && cR(BR[jk][mT[3]], mT[11]);
            ak[IR] && cR("mk:lk", mT[11]);
            const yk = ((...kk) => {
              kk[mT[0]] = mT[3];
              for (let Rk = mT[1]; Rk < lR[mT[0]]; Rk++) {
                function jk(...kk) {
                  kk[mT[0]] = mT[1]
                }
                if ("MW_E62" + mT[24] in hT && jk(), kk[mT[1]] === lR[Rk]) return lR[Rk]
              }
              return mT[13]
            })(ak[dR]);
            if (yk !== mT[13] && cR(yk, mT[11]), jk !== mT[13] && qk(jk.emitReplaced) === mT[11] && cR("mk:em", mT[11]), KR && cR("3s", mT[9]), JQ.gb && cR("3b", mT[9]), Sk(), lk && cR("3d", mT[9]), Yk && cR("3g", mT[9]), Tk === mT[13] || ck || cR(Tk, mT[9]), Gk !== mT[13] && cR(Gk, mT[9]), Ik === mT[13] && jk !== mT[13]) {
              const kk = qk(jk[mT[92] + "mMeshHitStac" + mT[103]]);
              typeof kk === mT[28] && (Ik = (mT[1], xT.i)(kk, Ak, Ak[mT[0]] - mT[3]))
            }
            Ik !== mT[13] && cR(Ik, mT[9]), Lk === mT[13] && Gj[mT[104]] !== mT[13] && gT(Lk = (mT[1], xT[mT[2]])(Gj[mT[104]]), Dk = (mT[1], xT[mT[23]])(Gj[mT[104]], qk((() => Gj[mT[23]] === mT[13] ? mT[13] : (mT[1], JQ[mT[105]])(Gj[mT[23]]))))), Lk !== mT[13] && cR(Lk, mT[9]), Dk !== mT[13] && cR(Dk, mT[9]), bk === mT[13] && typeof Gj[mT[77]] === mT[28] && gT(bk = (mT[1], xT[mT[46]])(Gj[mT[77]]), Bk = (mT[1], xT[mT[77]])(Gj[mT[77]], qk((() => Gj[mT[102]] === mT[13] ? mT[13] : (mT[1], JQ[mT[105]])(Gj[mT[102]]))))), bk !== mT[13] && cR(bk, mT[9]), Bk !== mT[13] && cR(Bk, mT[9]);
            const Ck = (mT[1], xT[mT[49]])(Gj[mT[49]], Gj.m);
            if (Ck !== mT[13] && cR(Ck, mT[9]), RR === mT[1]) return mT[13];
            if (kk[-mT[101]] === mT[13] && kR[mT[1]] && !(mT[1], FT[mT[46]])(Mk[mT[1]]))
              for (let jk = mT[3]; jk < wk; jk++)
                if (kR[jk] && (mT[1], FT[mT[46]])(Mk[jk])) {
                  const kk = Mk[jk];
                  for (let Rk = jk; Rk > mT[1]; Rk--) gT(Mk[Rk] = Mk[Rk - mT[3]], kR[Rk] = kR[Rk - mT[3]]);
                  gT(Mk[mT[1]] = kk, kR[mT[1]] = mT[11]);
                  break
                } if (gT(kk[mT[4]] = mT[1], kk[mT[14]] = kk[-mT[101]] === mT[13] ? mT[1] : wk), kk[mT[14]] > mT[1] && Tk !== mT[13] && ck && !Yk) {
              for (let Rk = kk[mT[14]]; Rk > mT[1]; Rk--) gT(Mk[Rk] = Mk[Rk - mT[3]], kR[Rk] = kR[Rk - mT[3]]);
              gT(Mk[mT[1]] = Tk, kR[mT[1]] = mT[9], kk[mT[4]] = mT[3], kk[mT[14]]++)
            }
            if (kk[mT[106]] = mT[1], jR++ % mT[4] === mT[3])
              for (let jk = mT[3]; jk < RR; jk++) yR(jk) < yR(kk[mT[106]]) && (kk[mT[106]] = jk);
            const Ek = Mk[kk[mT[106]]];
            (kR[kk[mT[106]]] ? QR : YR)[Ek] = rR++;
            const dk = kk[mT[106]] >= kk[mT[4]] && kk[mT[106]] < kk[mT[14]];
            if (!kR[kk[mT[106]]] || Ek === kk[-mT[101]] || kk[mT[106]] === mT[1] && !dk) return Ek === mT[15] ? (mT[1], FT.E)(ak[DR], FT[mT[2]]) : Ek;
            const nk = (kk[mT[24]] = kk[-mT[101]]) !== mT[13] && kk[mT[24]] !== void mT[1] ? kk[mT[24]] : Mk[mT[1]];
            return nk !== wR && gT(wR = nk, TR = (mT[1], JQ[mT[43]])(mT[13])), TR[Ek] ??= (mT[1], FT.z)(Ek, nk)
          }
        };
      let VR = Yr[mT[86]][mT[107]];
      const sR = () => zR !== Yr[mT[86]][mT[107]] ? zR : VR;
      let uR = mT[1],
        PR = mT[4],
        mR = mT[1],
        hR = mT[1];
      return {
        checks: iR,
        checkEvent: (...kk) => {
          kk[mT[0]] = mT[3];
          try {
            const Rk = Yk[pR];
            if (typeof Rk === mT[47] + mT[48] && !(kk[mT[1]] instanceof Rk) && !(mT[1], JQ.H)(kk[mT[1]])) return zR = Yr[mT[86]].NotEvent, mT[1];
            if (kk[mT[1]].isTrusted === mT[9]) return mT[1];
            let jk = mT[1];
            for (const rk in kk[mT[1]]) jk++;
            return jk < mT[68] ? (zR = Yr[mT[86]]["FewPropertie" + mT[77]], mT[1]) : HR()
          } catch {}
          return mT[1]
        },
        checkPadCall: () => {
          try {
            return HR()
          } catch {
            return mT[1]
          }
        },
        usedProp: sR,
        watchHeld: (...kk) => {
          gT(kk[mT[0]] = mT[4], kk[mT[4]] = mT[7]);
          const Rk = nk((() => {
              kk[mT[4]] = kk[mT[3]]()
            })),
            jk = kk[mT[1]] in fR ? fR[kk[mT[1]]] : fR[kk[mT[1]]] = vR++;
          NR[jk] = [kk[mT[1]], () => !Rk || kk[mT[3]]() !== kk[mT[4]]]
        },
        vA: (...kk) => {
          kk[mT[0]] = mT[1];
          const Rk = uk();
          return ((...kk) => {
            if (gT(kk[mT[0]] = mT[3], kk[-mT[108]] = mT[7], kk[mT[109]] = mT[7]), jk !== mT[13]) {
              const Rk = qk(jk.ew),
                rk = "v3" === Rk ? mT[14] : "v5" === Rk ? mT[8] : "v6" === Rk ? mT[10] : mT[4];
              rk !== mT[4] && (PR = rk);
              const Yk = qk(jk["inbuil" + mT[112] + mT[113]]);
              typeof Yk === mT[97] && Yk >= mT[1] && Yk <= mT[110] && (Yk | mT[1]) === Yk && (mR = Yk), gT(kk[-mT[108]] = qk(jk.reflectApplyHit), kk[mT[109]] = qk(jk.definerHit))
            }
            const Rk = kk[mT[1]] ? mT[56] : "11" === kk[mT[109]] ? mT[110] : "13" === kk[mT[109]] ? 13 : kk[-mT[108]] !== mT[7] && kk[-mT[108]] !== mT[13] ? mT[4] : "10" === kk[mT[109]] ? mT[68] : "12" === kk[mT[109]] ? 12 : mT[1];
            Rk !== mT[1] && (hR = Rk)
          })(Rk), uR++ % 10 === mT[1] && (aR(), NT((() => !JT(Yk[Qk][mT[99]][mT[99]](), Uk))) && (VR = VR === Yr[mT[86]][mT[111]] ? Yr[mT[86]][mT[111]] : Yr[mT[86]].Fr), NT((() => !JT(Yk[Qk][mT[99]](), Uk))) && (VR = Yr[mT[86]][mT[111]])), {
            flags: Rk ? Yr[mT[26]].Butto : mT[1],
            values: [
              [Yr[mT[104]].PhysicsVersion, PR],
              [Yr[mT[104]]["Inbuil" + mT[112] + mT[113]], mR],
              [Yr[mT[104]]["AltCom" + mT[114]], hR],
              [Yr[mT[104]]["ProbeUsedPro" + mT[43]], sR()]
            ]
          }
        }
      }
    };
    const eT = "[bloxd-wasm-client]";
    (0, Wj.o)(Hw.K);
    const WT = "bloxdWasmDownloadFailed",
      OT = Br.b,
      MT = "boot",
      kc = "playSources",
      Rc = "wasmBuild",
      jc = "bloxd-wasm-playable-legacy",
      rc = 1048576,
      Yc = 8 * rc,
      Qc = 1006,
      wc = 1e3,
      Tc = "You lost connection to the server.",
      cc = "general:lostConnection",
      yc = 1048576,
      Uc = 5e3,
      Ac = 100,
      Cc = [2e3, 1e4, 3e4],
      Ec = 3e4,
      Gc = 1500;
    let Lc = null,
      Dc = null,
      bc = !1,
      Bc = !1,
      Ic = !1,
      dc = null,
      lc = null,
      Sc = null,
      qc = null,
      nc = null,
      Kc = null,
      ac = null;
    const pc = new class {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = kk, this.soundOn = Rk, this.now = jk, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(kk) {
        var Rk;
        this.stopped || (null === (Rk = this.player) || void 0 === Rk || Rk.preload(kk))
      }
      endSession() {
        var kk, Rk;
        null === (kk = this.player) || void 0 === kk || kk.liftMuffle(), null === (Rk = this.player) || void 0 === Rk || Rk.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var kk;
        null === (kk = this.player) || void 0 === kk || kk.freeSoundsAfterGame()
      }
      load(kk) {
        if (null !== this.player || this.stopped) return;
        this.player = kk, kk.setMaster(this.master, this.soundOn);
        const Rk = this.now(),
          jk = this.local;
        this.local = [];
        for (const Yk of jk)
          if (!(Yk.stopped || !Yk.loop && Rk - Yk.at >= 300)) try {
            this.start(Yk, kk, Rk)
          } catch (rk) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", rk)
          }
      }
      start(kk, Rk, jk) {
        const {
          name: rk,
          pos: Yk,
          ear: Qk,
          maxHearDist: wk,
          refDistance: Tk,
          loop: ck,
          fade: yk
        } = kk, Uk = Rk.playGame(rk, kr(kk, jk), Yk, Qk, wk, Tk, ck);
        if (kk.sound = Uk, 1 !== kk.rate && Uk.rate(kk.rate), null !== kk.panner && Uk.setPannerAttr(kk.panner), null !== kk.moved && Uk.setPosition(kk.moved), null !== kk.muffle && Uk.setMuffle(kk.muffle), null !== yk && jk - yk.at < yk.ms) {
          const Rk = Mj(this.master);
          Rk > 0 ? Uk.fade(0, kk.volume * Rk, yk.at + yk.ms - jk) : Uk.setRelativeVolume(kk.volume)
        }
      }
      onAudioEvent(kk, Rk, jk, rk) {
        var Yk, Qk;
        return null === (Yk = null === (Qk = this.player) || void 0 === Qk ? void 0 : Qk.onAudioEvent(kk, Rk, jk, rk)) || void 0 === Yk || Yk
      }
      applyListener(kk) {
        var Rk;
        null === (Rk = this.player) || void 0 === Rk || Rk.applyListener(kk)
      }
      playGame(kk, Rk, jk, rk, Yk, Qk, wk) {
        if (this.stopped) return Oj.c;
        if (this.player) return this.player.playGame(kk, Rk, jk, rk, Yk, Qk, wk);
        const Tk = this.now();
        this.local = this.local.filter((kk => !kk.stopped && (kk.loop || Tk - kk.at < 300)));
        const ck = {
          name: kk,
          volume: Mj(Rk),
          fade: null,
          pos: jk && [jk[0], jk[1], jk[2]],
          ear: rk && [rk[0], rk[1], rk[2]],
          maxHearDist: Yk,
          refDistance: Qk,
          loop: wk,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Tk,
          stopped: !1,
          sound: null
        };
        this.local.push(ck);
        const yk = {
          stop: () => {
            var kk;
            return ck.stopped = !0, null === (kk = ck.sound) || void 0 === kk || kk.stop(), yk
          },
          fade: (kk, Rk, jk) => {
            if (ck.sound) return ck.sound.fade(kk, Rk, jk), yk;
            const rk = Mj(this.master),
              Yk = Mj(rk > 0 ? Rk / rk : Rk > 0 ? ck.volume : 0),
              Qk = this.now(),
              wk = kr(ck, Qk);
            return ck.volume = Yk, ck.fade = jk > 0 && wk !== Yk ? {
              from: wk,
              at: Qk,
              ms: jk
            } : null, yk
          },
          rate: kk => (ck.sound ? ck.sound.rate(kk) : ck.rate = kk, yk),
          getVolume: () => ck.sound ? ck.sound.getVolume() : ck.volume * Mj(this.master),
          getRelativeVolume: () => ck.sound ? ck.sound.getRelativeVolume() : ck.volume,
          setRelativeVolume: kk => (ck.sound ? ck.sound.setRelativeVolume(kk) : (ck.volume = Mj(kk), ck.fade = null), yk),
          setPannerAttr: kk => (ck.sound ? ck.sound.setPannerAttr(kk) : ck.panner = {
            ...kk
          }, yk),
          setPosition: kk => (ck.sound ? ck.sound.setPosition(kk) : ck.moved = [kk[0], kk[1], kk[2]], yk),
          setMuffle: kk => (ck.sound ? ck.sound.setMuffle(kk) : ck.muffle = kk, yk)
        };
        return yk
      }
      setMaster(kk, Rk) {
        var jk;
        this.master = kk, this.soundOn = Rk, null === (jk = this.player) || void 0 === jk || jk.setMaster(kk, Rk)
      }
      stop() {
        var kk;
        this.stopped = !0, null === (kk = this.player) || void 0 === kk || kk.stopAll();
        for (const Rk of this.local) Rk.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, Lj.e)(), !0);
    let zc = {
        wasm: "unknown",
        client: String(fR.d)
      },
      Fc = null,
      Hc = !1,
      Zc = () => {};

    function oc() {
      return new Promise((kk => {
        Zc = Rk => {
          Hc = !0, kk(Rk)
        }
      }))
    }
    let tc = oc(),
      Xc = () => {};
    const xc = new Promise((kk => {
      Xc = kk
    }));
    let Jc, Nc = null,
      vc = null,
      fc = null,
      ic = null;
    const Vc = function(kk) {
      let {
        load: Rk,
        coreReady: jk,
        prestartWorldgen: rk,
        markLoaded: Yk
      } = kk;
      const Qk = new Set,
        wk = function(kk, jk) {
          let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Rk(kk).then((() => {
            rk() && Yk({
              atMs: performance.now(),
              by: jk
            })
          }))
        };
      return {
        ahead: (kk, Rk) => {
          const Yk = wk(kk, "ahead", Rk);
          Qk.add(Yk), Yk.catch((() => {})).finally((() => {
            Qk.delete(Yk)
          })), jk().then((jk => {
            null !== jk && Rk() && rk(kk)
          }))
        },
        forJoin: kk => {
          const Rk = wk(kk, "join");
          return 0 === Qk.size ? Rk : Rk.catch((() => wk(kk, "join")))
        }
      }
    }({
      load: kk => (0, kR.m)(pc, kk),
      coreReady: () => tc,
      prestartWorldgen: sc,
      markLoaded: Lk.o
    });

    function sc(kk) {
      var Rk;
      (function(kk) {
        const Rk = (0, Er.Tb)(kk);
        return "greenville" === Rk ? !(0, Er.Qb)(kk) : "classic" !== Rk ? qT.has(Rk) : !(0, iR.j)(kk) && !nT.has((0, Er.Qb)(kk))
      })(kk) && (null === (Rk = fc) || void 0 === Rk || Rk.prestart())
    }
    let uc = null,
      Pc = null,
      mc = null,
      hc = null,
      gc = null,
      ec = null,
      Wc = null,
      Oc = null,
      Mc = null,
      ky = null,
      Ry = null,
      jy = null,
      ry = null,
      Yy = null,
      Qy = null,
      wy = !1,
      Ty = null,
      cy = null;
    async function yy() {
      const kk = cy;
      if (null !== kk) try {
        var Rk, jk;
        await kk.ensure(null !== (Rk = null === (jk = Ty) || void 0 === jk ? void 0 : jk.joinedGlLook()) && void 0 !== Rk ? Rk : "classic")
      } catch (rk) {
        throw new kR.e(rk)
      }
    }
    const Uy = new Set,
      Ay = new Set;

    function Cy(kk) {
      if (!Uy.has(kk)) {
        Uy.add(kk);
        for (const jk of Ay) try {
          jk(kk)
        } catch (Rk) {
          console.error(`${eT} a startup listener threw`, Rk)
        }
      }
    }

    function Ey(kk) {
      wy = !0, kk.isStopped || Cy("texturesIn")
    }
    let Gy = 1,
      Ly = -1 / 0;
    const Dy = 1 << 25;
    let by = -1 / 0,
      By = -1 / 0,
      Iy = !1,
      dy = null,
      ly = !1,
      Sy = !1,
      qy = 0,
      ny = 0,
      Ky = null,
      ay = !1;
    const py = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let zy = 0,
      Fy = 0,
      Hy = null,
      Zy = null,
      oy = null,
      ty = null;
    const Xy = new WeakMap;
    let xy = null,
      Jy = null,
      Ny = !1,
      vy = null,
      fy = null,
      iy = null,
      Vy = null,
      sy = null,
      uy = null,
      Py = 0;
    const my = new Set;
    let hy = 0,
      gy = 0,
      ey = 0,
      Wy = null,
      Oy = null,
      My = null,
      kU = null,
      RU = -1 / 0,
      jU = -1 / 0,
      rU = null;
    const YU = new Set;
    let QU = !1,
      wU = null;
    const TU = new Map,
      cU = new Set;
    let yU = !1,
      UU = null;
    const AU = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let CU = null,
      EU = !1,
      GU = kk => (kk[0] !== RT.d.Board && kk[0] !== RT.d.Leaderboard || (EU = !0), [0, 0]),
      LU = () => {},
      DU = () => {},
      bU = null,
      BU = null;
    const IU = new class {
      constructor(kk) {
        this.reached = kk, this.next = 1
      }
      observe(kk) {
        if (!(kk < this.next)) {
          for (; this.next <= kk;) this.next *= 2;
          this.reached(kk)
        }
      }
    }((kk => {
      console.warn(`${eT} chunk cancels from the server this session: ${kk}`)
    }));
    let dU = 1,
      lU = null,
      SU = null,
      qU = null,
      nU = null,
      KU = null,
      aU = null,
      pU = null,
      zU = null,
      FU = null,
      HU = !1,
      ZU = !1,
      oU = 0;
    const tU = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(kk, Rk) {
        let {
          activated: jk,
          joining: rk,
          joined: Yk
        } = Rk;
        if (null !== jk && jk !== this.join && (this.join = jk, this.marked = 0), null === this.join || (null === rk ? !Yk : rk !== this.join)) return 0;
        const Qk = kk & UY & ~this.marked;
        return this.marked |= Qk, Qk
      }
    };
    let XU = null,
      xU = !1,
      JU = null,
      NU = null;
    const vU = new cY.b(new Sr.e),
      fU = new yY.e(new Sr.e, {
        request: kk => requestAnimationFrame(kk),
        cancel: kk => {
          cancelAnimationFrame(kk)
        }
      }, (() => {
        VU && (document.removeEventListener("visibilitychange", yE), window.removeEventListener("pagehide", UE))
      }));
    let iU = !1,
      VU = !1,
      sU = "",
      uU = null;
    const PU = new class {
      constructor(kk) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !kk
      }
      get watching() {
        return null !== this.game
      }
      joined(kk) {
        this.firstSeen ? kk !== this.game && (this.game = null) : null !== kk && (this.firstSeen = !0, this.game = kk)
      }
      frame(kk, Rk) {
        const jk = this.game;
        return null === jk ? null : kk === jk ? (this.game = null, null) : function(kk) {
          const Rk = Qr.U.PlayerBound | Qr.V.PlayerChunk;
          return (kk & Rk) === Rk
        }(Rk) ? (this.game = null, jk) : null
      }
    }(AY.g);
    let mU = null,
      hU = !1,
      gU = !1;
    const eU = new class {
        constructor(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sj.f;
          this.EA = kk, this.hidden = Rk, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(kk) {
          this.end(), this.countdown = new sj.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !kk()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var kk;
          null === (kk = this.countdown) || void 0 === kk || kk.stop(), this.countdown = null, this.show(null)
        }
        restoring(kk) {
          this.restoringShown = kk, this.show(this.stuck)
        }
        show(kk) {
          this.stuck = kk;
          const Rk = this.restoringShown ? null : kk;
          Rk !== this.published && (this.published = Rk, this.EA(Rk))
        }
      }((kk => {
        ck.l.EA(Lk.d, kk)
      })),
      WU = new class {
        constructor(kk) {
          this.EA = kk, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(kk, Rk) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            Rk() && this.deviceLost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            Rk() && (this.lossPending = !1)
          })))
        }
        frame(kk, Rk, jk) {
          (0, Sj.b)(kk) && (this.lossPending = !1);
          const rk = jk - this.lastFrameMs;
          this.lastFrameMs = jk, this.lossPending && Rk && (0, Sj.d)(kk) ? (null === this.undrawnSinceMs || rk > 1e3) && (this.undrawnSinceMs = jk) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && jk - this.undrawnSinceMs >= 2e3)
        }
        hold(kk) {
          this.held = kk, this.show(kk || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(kk) {
          kk !== this.shown && (this.shown = kk, this.EA(kk))
        }
      }((kk => {
        ck.l.EA(Lk.k, kk), eU.restoring(kk)
      })),
      OU = new class {
        constructor(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.lA = kk, this.now = Rk, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(kk, Rk) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            Rk() && this.contextLost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            Rk() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(kk, Rk) {
          (0, Sj.d)(kk) && Rk && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(kk) {
          const Rk = this.lastRestore;
          return null !== Rk && kk - Rk.atMs < 3e4 ? Rk : null
        }
        contextRestored() {
          const kk = this.take();
          if (null === kk) this.lastRestore = null;
          else {
            var Rk, jk;
            const rk = this.unheldRestore(kk.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.firstLostAtMs) && void 0 !== Rk ? Rk : kk.lostAtMs,
              asked: null !== (jk = null === rk || void 0 === rk ? void 0 : rk.asked) && void 0 !== jk && jk || kk.asked
            };
            const Yk = kk.asked ? "restore_context" : "natural";
            this.lA(`webgl_restored_${Yk}_${kk.delay}`, `WebGL2 context restored (${Yk}, wasm)`)
          }
        }
        gaveUp() {
          const kk = this.take();
          if (null !== kk) {
            var Rk;
            const jk = this.unheldRestore(kk.lostAtMs),
              rk = null === jk ? kk.delay : (0, nj.k)(this.now() - jk.firstLostAtMs),
              Yk = kk.asked || null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.asked) && void 0 !== Rk && Rk ? "restore_tried" : "restore_untried";
            this.lA(`webgl_rejoin_${Yk}_${rk}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const kk = this.lostAtMs;
          return null === kk ? null : (this.lostAtMs = null, {
            lostAtMs: kk,
            delay: (0, nj.k)(this.now() - kk),
            asked: this.asked
          })
        }
      }(Pr.reportRenderRecovery),
      MU = new class {
        constructor(kk) {
          var Rk, jk, rk, Yk;
          this.deps = kk, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Rk = kk.storage) && void 0 !== Rk ? Rk : Pk.m, this.now = null !== (jk = kk.now) && void 0 !== jk ? jk : performance.now.bind(performance), this.wallNow = null !== (rk = kk.wallNow) && void 0 !== rk ? rk : Date.now, this.setTimer = null !== (Yk = kk.setTimer) && void 0 !== Yk ? Yk : (kk, Rk) => {
            setTimeout(kk, Rk)
          }
        }
        watch(kk, Rk) {
          this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
            Rk() && this.lost()
          })), kk.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const kk = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = kk, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = kk, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const kk = this.now(),
            Rk = ++this.generation;
          this.setTimer((() => {
            Rk === this.generation && this.end("restored", kk)
          }), 3e4)
        }
        reload(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Rk ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void kk();
          this.heldReload = kk, this.deps.hold(!0);
          const jk = ++this.generation,
            rk = () => this.lastLostAtMs + Bj.d + 5e3,
            Yk = () => {
              this.setTimer(Qk, Math.max(0, Math.min(5e3, rk() - this.now())))
            },
            Qk = () => {
              jk === this.generation && (this.deps.probe() ? this.release("cleared_reload", kk) : this.now() >= rk() ? this.release("gave_up", kk) : Yk())
            };
          Yk()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Rk = (0, Fj.f)(this.storage);
          null !== Rk && this.writeMarker(kk ? {
            lostAt: Rk.lostAt
          } : {
            ...Rk,
            leftAt: this.wallNow()
          })
        }
        release(kk, Rk) {
          this.end(kk), Rk()
        }
        end(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const jk = this.firstLostAtMs;
          if (this.clear(), null !== jk) {
            const {
              code: rk,
              message: Yk
            } = (0, Fj.l)(kk, Rk - jk);
            this.deps.lA(rk, Yk)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Fj.c)
        }
        writeMarker(kk) {
          this.storage.setItem(Fj.c, kk)
        }
      }({
        lA: Pr.reportRenderRecovery,
        probe: () => Hj("rust_webgl1" === (0, Hw.K)()),
        hold: kk => {
          WU.hold(kk)
        }
      });
    let kA = !1,
      RA = !0,
      jA = null,
      rA = null,
      YA = 0,
      QA = !1,
      wA = !1,
      TA = null,
      cA = null,
      yA = null,
      UA = !1,
      AA = null,
      CA = 0;

    function EA() {
      if (null === lU) return null;
      const {
        canvas: kk,
        element: Rk,
        backend: jk
      } = lU, rk = {
        canvas: Rk,
        renderer: ej.e[jk]
      };
      return kk === Rk ? rk : {
        ...rk,
        contextEvents: kk,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: kk
      }
    }

    function GA() {
      return Sc ??= Promise.all([jk.e(219), jk.e(110), jk.e(125), jk.e(296), jk.e(315), jk.e(200), jk.e(295), jk.e(132), jk.e(294), jk.e(116), jk.e(61), jk.e(199), jk.e(354), jk.e(353), jk.e(87)]).then((() => jk(55253))).then((kk => (lc = kk, Object.assign(globalThis, {
        bloxdPreviewPage: kk.pagePreviews()
      }), kk)), (kk => {
        throw Sc = null, kk
      })), Sc
    }

    function LA() {
      return dc ??= jk.e(85).then((() => jk(56288))).catch((kk => {
        throw dc = null, new kR.e(kk)
      })), dc
    }
    class DA {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(kk) {
        return null !== this.host ? kk(this.host) : GA().then((Rk => (this.host ??= new Rk.WasmPreviewHost(Rk.pagePreviews()), kk(this.host))))
      }
      openMob(kk) {
        return this.open((Rk => Rk.openMob(kk)))
      }
      openPet(kk) {
        return this.open((Rk => Rk.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((Rk => Rk.openMobLineup(kk)))
      }
      openCharacter(kk, Rk) {
        return this.open((jk => jk.openCharacter(kk, Rk)))
      }
    }

    function bA() {
      Ic || (Ic = !0, Iw.g.setHost(new DA), (0, er.o)(), Ew.i.setFollower(ZC), Object.assign(globalThis, {
        bloxdPreviews: Iw.g
      }))
    }

    function BA() {
      GA().then((kk => {
        kk.pagePreviews().prefetch()
      }), (() => {}))
    }

    function IA() {
      let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Bc) return;
      Bc = !0, kA = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), RA = !kA, console.info(`${eT} starting`), kA && !(0, qr.c)(window.location.pathname) || TE(), bc || (bc = !0, (0, Lk.qb)(new mj(uA, MA, EA)), (0, Ek.q)(new hj), (0, Lk.nb)(new gj((() => performance.now() - Ly))), (0, Lk.hb)()), kA && ck.l.subscribe("appManagerUpdated|gameState", sA), bA(), (0, Pr.setCrashScreen)(aE), (0, Rw.h)(), (0, Gj.p)();
      let Rk = null;
      try {
        Rk = PT("ldbayn8f5tj", (() => {
          var kk, Rk;
          return null !== (kk = null === (Rk = Nc) || void 0 === Rk ? void 0 : Rk.ws) && void 0 !== kk ? kk : null
        }), kk, "xkfnmhdwet")
      } catch (rk) {
        console.error(`${eT} probes`, rk)
      }
      const jk = function() {
        const kk = (0, tQ.o)(),
          Rk = (0, tQ.i)();
        let jk = !1;
        return rk => {
          kk && !jk && (jk = !0, (0, Pr.reportStaleBuildReload)(kk, Rk, rk))
        }
      }();
      tC(), kA || function() {
        const kk = function(kk) {
          var Rk;
          const jk = new URLSearchParams(kk),
            rk = jk.get("game");
          return rk ? {
            game: rk,
            lobby: null !== (Rk = jk.get("lobby")) && void 0 !== Rk ? Rk : null
          } : null
        }(window.location.search);
        if (kk) return (0, iR.j)(kk.game) && tC().request(), void qA(kk.game, kk.lobby);
        const Rk = new URLSearchParams(window.location.search).get("ws");
        if (!Rk) return;
        tc.then((kk => {
          kk && async function(kk, Rk) {
            try {
              await (0, kR.j)(kk), vy = YC(new WebSocket(Rk)), null !== vy && Gw.b.setGame(null), lA()
            } catch (rk) {
              console.error(`${eT} ?ws=${Rk} did not attach`, rk)
            }
          }(kk, Rk)
        }))
      }(), TA = Rk, dA(Rk, jk)
    }

    function dA(kk, Rk) {
      (async function(kk) {
        var Rk, rk, Yk, Qk, wk, Tk;
        CA > 0 && (Fk = CA, Hk = performance.now(), qk = null, nk = null, ak = "previews", pk = null, zk = !1, (0, Pr.setCrashCoreRecycles)(CA));
        if ("undefined" === typeof WebAssembly) return IC("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const yk = (0, Hw.ab)();
        let Uk = await (0, Hw.V)();
        if (lC(Uk) && (0, kj.f)(SC, Date.now(), kj.b)) {
          const kk = qC(Uk, yk),
            Rk = await async function(kk) {
              let {
                decline: Rk,
                detail: jk,
                details: rk
              } = kk;
              console.warn(`${eT} ${jk}: waiting for a WebGL context`);
              const Yk = performance.now(),
                Qk = await Xw({
                  sleep: (kk, Rk) => (0, Aj.e)(kk, Rk).catch((() => {})),
                  repick: async () => {
                    const kk = await (0, Hw.db)();
                    return lC(kk) ? null : {
                      lE: kk
                    }
                  },
                  showScreen: kk => {
                    const jk = (0, tR.l)("blockedAfterLoss" === Rk ? "graphicsLost" : "noContext");
                    return NR({
                      ...jk,
                      cancel: kA ? jk.cancel : null
                    }, kk)
                  }
                }),
                wk = String(Math.round(performance.now() - Yk));
              if (null === Qk.picked) {
                const kk = Qk.gaveUp ? "waited" : "left";
                return (0, Pr.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Qk.tries,
                  detail: `${jk}; ${kk}`,
                  details: {
                    ...rk,
                    waitedMs: wk
                  }
                }), Qk.gaveUp ? {
                  gaveUp: !0
                } : ((0, lR.i)("/"), null)
              }
              const {
                lE: Tk
              } = Qk.picked;
              if (!(0, Br.H)(Tk)) {
                var ck;
                const kk = null !== (ck = null === Tk || void 0 === Tk ? void 0 : Tk.backend) && void 0 !== ck ? ck : "none";
                (0, Pr.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Qk.tries,
                  detail: jk,
                  details: {
                    ...rk,
                    backend: kk,
                    waitedMs: wk
                  }
                }), null !== Tk && (0, Hw.$)(Tk.backend)
              }
              return Qk.picked
            }(kk);
          if (null === Rk) return null;
          if ("gaveUp" in Rk) return (0, Pr.setCrashBackend)("unsupported"), IC("browser", kk.decline, kk.detail, {
            ...kk.details,
            afterWait: "true"
          }), null;
          Uk = Rk.lE
        }
        const Ak = await async function(kk, Rk) {
          const jk = (0, Br.H)(kk) ? qC(kk, Rk) : null;
          if (null === jk || void 0 === jk || !jk.retries) return kk;
          console.warn(`${eT} ${jk.detail}: picking again in ${dC} ms`), await new Promise((kk => {
            setTimeout(kk, dC)
          }));
          const rk = await (0, Hw.db)();
          if (!(0, Br.H)(rk)) {
            var Yk;
            (0, Pr.reportNoBackendRetry)("reprobed", jk.decline, jk.detail, {
              ...jk.details,
              backend: null !== (Yk = null === rk || void 0 === rk ? void 0 : rk.backend) && void 0 !== Yk ? Yk : "none"
            }), null !== rk && (0, Hw.$)(rk.backend)
          }
          return rk
        }(Uk, yk);
        if ((0, Pr.setCrashBackend)((0, Br.H)(Ak) ? "unsupported" : null !== (Rk = null === Ak || void 0 === Ak ? void 0 : Ak.backend) && void 0 !== Rk ? Rk : "none"), (0, Br.H)(Ak)) return function(kk) {
          let {
            decline: Rk,
            detail: jk,
            details: rk,
            retries: Yk
          } = kk;
          if (Yk && (0, MR.l)()) return (0, Pr.reportNoBackendRetry)("reload", Rk, jk, rk), void aC(`${jk}, again after ${dC} ms`);
          IC("browser", Rk, jk, Yk ? {
            ...rk,
            afterReload: String(MR.x)
          } : rk)
        }(qC(Ak, yk)), null;
        if ((0, JY.s)("render")) try {
          const {
            startRenderDebug: kk
          } = await Promise.all([jk.e(110), jk.e(69)]).then((() => jk(7602)));
          kk(Ak)
        } catch (VR) {
          console.warn("The render debug topic didn't load", VR)
        }
        if ((0, JY.s)("renderlite")) try {
          const {
            startRenderLite: kk
          } = await Promise.all([jk.e(351), jk.e(70)]).then((() => jk(56298)));
          nU = kk(Ak)
        } catch (VR) {
          console.warn("The renderlite debug topic didn't load", VR)
        }
        if ((0, JY.s)("stall")) try {
          const {
            startStallDebug: kk
          } = await jk.e(79).then((() => jk(56301)));
          KU = kk()
        } catch (VR) {
          console.warn("The stall debug topic didn't load", VR)
        }
        if ((0, JY.s)("spawn")) try {
          const {
            SpawnDebug: kk
          } = await jk.e(78).then((() => jk(56310)));
          aU = new kk({
            position: kk => {
              const Rk = (0, kR.i)();
              return !(null === Rk || void 0 === Rk || !Rk.isCoreRunning) && Rk.api.readPosition(Rk.api.localId, kk)
            },
            chunkLoaded: (kk, Rk, jk) => {
              var rk, Yk;
              return null !== (rk = null === (Yk = (0, kR.i)()) || void 0 === Yk ? void 0 : Yk.chunks.isLoaded(kk, Rk, jk)) && void 0 !== rk && rk
            }
          })
        } catch (VR) {
          console.warn("The spawn debug topic didn't load", VR)
        }
        if ((0, JY.s)("playercount")) try {
          const {
            startPlayerCountDebug: kk
          } = await Promise.all([jk.e(352), jk.e(67)]).then((() => jk(56312)));
          kk()
        } catch (VR) {
          console.warn("The playercount debug topic didn't load", VR)
        }
        if ((0, JY.s)("renderprobe")) try {
          const {
            startRenderProbe: kk
          } = await jk.e(71).then((() => jk(56319)));
          kk(Ak)
        } catch (VR) {
          console.warn("The renderprobe debug topic didn't load", VR)
        }
        if ("webgl" === (null === Ak || void 0 === Ak ? void 0 : Ak.backend) && kA && "address" !== MR.r.reason) {
          const kk = (0, HQ.e)(Ak);
          null !== kk && (0, Rj.g)(kk)
        }
        const Ek = null !== (rk = null === Ak || void 0 === Ak ? void 0 : Ak.backend) && void 0 !== rk ? rk : null;
        AU.adapter = null !== (Yk = null === Ak || void 0 === Ak ? void 0 : Ak.adapter) && void 0 !== Yk ? Yk : null, AU.boundAtMs = null, AU.indirectHangs = null, AU.restoresSkipped = null;
        const Gk = !(0, Br.Hb)();
        null === Ak || (0, Br.W)(Ak.reason) || console.info(`${eT} drawing with ${Ak.backend}: ${Ak.reason}`);
        const Dk = (0, Hw.J)();
        tk("previews"), Xc(!0), (0, kR.p)((kk => {
          try {
            null !== Ek && (bU = kk.startSkyFeed, FC(), function(kk) {
              var Rk, jk;
              GU = kk.rasterText, iy = kk.setTextLocalPlayer, kk.setTextLocalPlayer(null !== (Rk = null === (jk = fy) || void 0 === jk ? void 0 : jk.info.playerDbId) && void 0 !== Rk ? Rk : null), LU = kk.drainTextRerasters, DU = kk.loadTextIcons, kk.warmText((() => HU)), kk.textChanged(EU), HU && setTimeout(DU, 0)
            }(kk), BU = kk.startShellAnalytics, fC())
          } finally {
            wA || (pU = kk.followMenuPrefs({
              setSoundPrefs: RC,
              setEnvPrefs: jC,
              setUiPrefs: kC,
              setLookPrefs: rC
            }), zU = kk.watchTouchWalkKeys(kR.i))
          }
        })), (0, kR.k)(pc).catch((kk => {
          console.warn(`${eT} the game code did not load: a join asks again`, kk)
        }));
        const bk = (0, Hw.r)(Ak);
        bk.catch((() => {}));
        const Bk = "webgl" === Ek ? (0, gw.h)() : null;
        null !== Bk && (0, gw.d)(Bk).catch((kk => {
          console.warn(`${eT} WebGL2's ${Bk} look did not download: a join asks again`, kk)
        }));
        let Ik, dk;
        const lk = (0, YY.e)();
        "loading" === (0, sR.s)() && (xk(), tk("load"));
        try {
          const kk = null === Ek ? null : await (await GA()).pagePreviews().beginSession();
          Ik = function(kk) {
              const Rk = null !== kk && void 0 !== kk ? kk : document.createElement("canvas");
              Rk.id = "wasm-game-canvas", (0, Vw.n)();
              const jk = (0, Pj.g)(),
                rk = (0, Pj.i)(jk);
              Rk.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, iw.f)(Rk, rk), (0, Pj.e)(Rk, jk), Rk.width = rk.bufferWidth, Rk.height = rk.bufferHeight;
              const Yk = document.createElement("div");
              return Yk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Yk.append(Rk), PA(Yk, RA), jA = Yk, document.body.append(Yk), Rk
            }(kk), dk = gY(Ik, lk, "webgl" === Ek, null === kk && null === (0, Hw.Q)()), rA = {
              surface: dk,
              backend: Ek
            }, OU.watch(dk, dE), MU.watch(dk, dE),
            function(kk) {
              if (ZE.has(kk)) return;
              ZE.add(kk), kk.addEventListener("webglcontextlost", (() => {
                var Rk;
                if (!HE(kk)) return;
                const jk = null !== ty && LE(),
                  rk = null === (Rk = window.bloxdRenderDebug) || void 0 === Rk ? void 0 : Rk.vaos;
                setTimeout((() => {
                  var kk, Rk, Yk, Qk, wk;
                  null === (kk = nU) || void 0 === kk || kk.glContextLost(jk, rk, null !== (Rk = null !== (Yk = !1 === (null === (Qk = qc) || void 0 === Qk ? void 0 : Qk.isStopped) ? qc.addDistanceInUse() : null) && void 0 !== Yk ? Yk : null === (wk = FE()) || void 0 === wk ? void 0 : wk.horizontal) && void 0 !== Rk ? Rk : null)
                }), 0)
              }))
            }(dk);
          const Rk = dk;
          WU.watch(dk, (() => HE(Rk)))
        } catch (uR) {
          return vk("fetch"), await hE({
            site: Rc,
            error: uR
          }, (() => {
            (0, Pr.showUnsupported)((0, tR.u)("fetch"), ST.e.fetch, `the previews did not load: ${String(uR)}`)
          })), null
        }
        let Sk;
        xk(), tk("loading" === (0, sR.s)() ? "load" : "build");
        try {
          Sk = await bk
        } catch (uR) {
          return vk("fetch"), await hE({
            site: Rc,
            error: uR
          }, (() => {
            (0, Pr.showUnsupported)((0, tR.u)("fetch"), ST.e.fetch, `the ${null!==Ek&&void 0!==Ek?Ek:"client"} build did not load: ${String(uR)}`)
          })), null
        }
        const Kk = (0, Hw.l)(),
          Zk = !Kk && !0 !== Pk.m.getItem(WT),
          Jk = !Kk && "loading" === (0, sR.s)();
        tk("load"), await (0, Zw.e)(Sk, {
          reloadFailedDownload: Zk
        }), Jk && !(0, sR.G)() && await (0, Zw.e)(Sk, {
          reloadFailedDownload: Zk
        });
        let Nk = !1,
          fk = !1;
        const ik = (0, sR.m)();
        if (!(0, sR.G)() && ("compile" === ik || "instantiate" === ik) && (0, sR.D)()) {
          const kk = (0, sR.g)();
          console.warn(`${eT} the wasm client did not ${ik} here (${kk}): loading it again`);
          const Rk = await async function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow,
              jk = !1,
              rk = 0;
            for (const Yk of Rk) {
              if (!kk.retryable()) break;
              if (kk.outOfMemory() && (jk = !0, "spent" === kk.stepDownMemory())) return {
                recovered: !1,
                tries: rk,
                outOfMemory: jk,
                spent: !0
              };
              if (await kk.sleep(Yk), rk++, await kk.retry()) return {
                recovered: !0,
                tries: rk,
                outOfMemory: jk,
                spent: !1
              }
            }
            return jk ||= kk.outOfMemory(), {
              recovered: !1,
              tries: rk,
              outOfMemory: jk,
              spent: !1
            }
          }({
            sleep: kk => (0, Aj.e)(kk),
            outOfMemory: () => (0, Tr.b)((0, sR.l)()),
            retryable: sR.D,
            stepDownMemory: () => "instantiate" !== (0, sR.m)() || !pC() || (0, ir.r)() ? "none" : "halve" === (0, ir.o)() ? "halved" : "spent",
            retry: Zw.f
          });
          Nk = Rk.outOfMemory, fk = Rk.spent;
          const {
            tries: jk,
            recovered: rk
          } = Rk, Yk = rk ? kk : (0, sR.g)();
          (0, Pr.reportLoadRecovery)({
            step: "load",
            stage: ik,
            oom: Nk,
            outcome: rk ? "recovered" : "gaveUp",
            tries: jk,
            detail: Yk
          })
        }
        qk ??= performance.now();
        const Vk = zc;
        if (!(0, sR.G)()) {
          (0, sR.E)() && "compile" !== ik && "instantiate" !== ik && Pk.m.setItem(WT, !0);
          const kk = (0, sR.m)();
          if (vk("instantiate" === kk || null === kk ? `instantiate_${Xk((0,sR.l)())}` : kk), "call" === kk) KE({
            site: lr.B,
            error: (0, sR.l)(),
            header: null
          }, Vk);
          else {
            const Rk = null !== kk && void 0 !== kk ? kk : "instantiate",
              jk = () => {
                (0, Pr.showUnsupported)((0, tR.u)(Rk), ST.e[Rk], (0, sR.g)())
              },
              rk = "compile" === ik || "instantiate" === ik ? ik : kk;
            if ("compile" === rk || "instantiate" === rk) {
              const kk = Nk || (0, Tr.b)((0, sR.l)());
              if (kA && (kk && pC() ? !fk && "spent" !== (0, ir.o)(Date.now(), !0) : (0, MR.l)())) {
                const Rk = (0, sR.g)();
                return (0, Pr.reportLoadReload)((0, tR.u)(rk), ST.e[rk], Rk), aC(`the wasm client ${kk?"ran out of memory to":"did not"} ${rk} here (${Rk})`), null
              }(0, Pr.showUnsupported)(kk ? "memory" : (0, tR.u)(rk), ST.e[rk], (0, sR.g)())
            } else if ("fetch" === Rk) {
              const kk = [Sk.url().href, WR.g.url().href];
              await hE({
                site: Rc,
                error: (0, sR.g)(),
                urls: kk
              }, (() => {
                jk()
              }))
            } else jk()
          }
          return null
        }
        0 === CA && (0, PR.K)(Sk.url()) && (0, Pr.reportUnstreamedCoreLoad)();
        const uk = (0, sR.u)();
        let mk, hk = Vk;
        tk("core");
        try {
          hk = {
            ...Vk,
            wasm: uk.FC()
          };
          const {
            PC: kk
          } = Sk.bindings, Rk = kk.fW();
          if (Rk !== Yr.r) return vk("core_other"), KE({
            site: lr.e,
            error: `core ABI ${Rk}, page ABI ${Yr.r}`,
            header: null
          }, hk), null;
          const [jk, rk] = (0, Yr.re)();
          mk = new kk(jk, rk), cA = mk
        } catch (uR) {
          return vk(`core_${Xk(uR)}`), KE({
            site: lr.e,
            error: uR,
            header: null
          }, hk), null
        }
        vk("ok"), zc = hk, Fc = Sk.bindings;
        const gk = new lr.j(mk, sR.o, {
          onCrash: kk => {
            var Rk;
            null === (Rk = nU) || void 0 === Rk || Rk.crashed(kk),
              function(kk, Rk, jk, rk) {
                if ("webgpu" !== Rk || (0, Hw.h)()) return !1;
                const Yk = function(kk) {
                  if (kk.site === lr.g && (0, Br.O)(kk.error)) return "frames_refused";
                  return kk.site === OT && (0, Br.Q)(kk.error) ? "start_failed" : null
                }(kk);
                if (null === Yk) return !1;
                if (null !== (0, Br.Ab)(Yk, rk, (0, dr.d)(kk.error))) return (0, Pr.countRenderLost)(Yk, kk.error, AU), !1;
                return Bj.I.reloaded(null, !1), (0, Pr.reportRenderReload)("webgpu", "start_failed" === Yk ? 0 : 1, jk, {
                  cause: Yk,
                  error: kk.error,
                  context: AU,
                  session: oE(null),
                  hiddenRestores: pj.c.restored
                }), hC(), !0
              }(kk, Ek, hk, Gk) || KE(kk, hk)
          },
          onNetEvent: uC,
          onReconnectGrace: DC,
          onJoinPreloadEnded: LC,
          onCoreErrors: (kk, Rk) => {
            var jk, rk;
            let Yk, Qk = 0;
            void 0 !== kk.find((kk => {
              let {
                code: Rk
              } = kk;
              return Rk === Yr.D.RenderDeviceLost
            })) && ((0, Hw.F)(), (0, Ij.c)(), (0, eR.j)((0, Bj.p)((0, Dj.g)())), WU.deviceLost(), "webgpu" === Ek && ((0, dr.g)(CU), Bj.I.lost(), Qk = pj.c.lost(Fc) ? pj.c.restored : 0, Yk = Qk > 0 ? `hiddenRestore${Qk}` : void 0)), null === (jk = nU) || void 0 === jk || jk.coreErrors(kk);
            const wk = () => {
              (0, Pr.reportCoreErrors)(kk, Rk, hk, ((kk, Rk) => {
                var jk, rk, Yk;
                return kk === Yr.D.EnvUnknownSky ? (0, Pr.unknownSkyWords)(jj.c.get("skyBox")) : kk === Yr.D.RenderDeviceLost ? (0, Pr.deviceLossWords)(Rk, AU.boundAtMs, performance.now(), Qk, (0, eR.f)()) : (0, Vj.M)(null === (jk = CU) || void 0 === jk ? void 0 : jk.iW(kk, Rk), null !== (rk = null === (Yk = Ty) || void 0 === Yk ? void 0 : Yk.implInJoinedGame()) && void 0 !== rk ? rk : null)
              }), Yk)
            };
            kk.some((kk => {
              let {
                code: Rk
              } = kk;
              return Rk === Yr.D.EnvUnknownSky
            })) ? queueMicrotask(wk) : wk(), null === (rk = Ty) || void 0 === rk || rk.coreErrors(kk)
          },
          onRenderReload: (kk, Rk, jk) => {
            ! function(kk, Rk, jk, rk, Yk, Qk) {
              var wk;
              if ((0, Hw.h)()) return;
              const Tk = Rk === Yr.Yc.WEBGPU,
                ck = rk === Yr.Yc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                yk = rk === Yr.Yc.RESTORE_LOST,
                Uk = (0, dr.n)(CU),
                Ak = Tk && "lost" === ck && function(kk) {
                  let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Bj.p)((0, Dj.g)()),
                    jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
                  return !("hidden" !== Rk || void 0 === kk || !(0, nj.t)(kk)) && (0, kj.f)(Kj, jk, aj)
                }(null === Uk || void 0 === Uk ? void 0 : Uk.message),
                Ek = Tk && (0, Bj.q)(AU.adapter, jk, "lost" === ck, yk && !Ak);
              null === (wk = nU) || void 0 === wk || wk.reload(Tk, jk, ck, null === Uk || void 0 === Uk ? void 0 : Uk.message);
              const Gk = Tk && !Ak ? (0, Br.Ab)(ck, Yk, Uk) : null;
              if (null !== Gk) {
                (0, Pr.countRenderLost)(ck, Uk, AU);
                const Rk = void 0 === Uk ? "" : ` (${Uk.message})`;
                return void kk.crash(Pr.RENDER_RELOAD_SITE, new Error(`${(0,Pr.renderReloadMessage)("webgpu",ck,jk)} and ${Gk}${Rk}`))
              }
              const Lk = Tk ? "webgpu" : "webgl1" === Qk ? "webgl1" : "webgl";
              "lost" === ck && (0, Hw.F)();
              if (!Tk) {
                if (OU.gaveUp(), !(0, MR.l)()) {
                  (0, Pr.countRenderLost)(ck, Uk, AU);
                  const Rk = void 0 === Uk ? "" : ` (${Uk.message})`;
                  return void kk.crash(Pr.RENDER_RELOAD_SITE, new Pr.GraphicsLostError(`${(0,Pr.renderReloadMessage)(Lk,ck,jk)} and ${MR.f}${Rk}`))
                }
                console.warn(`${eT} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Pr.reportRenderReload)(Lk, jk, zc, {
                from: "game",
                cause: ck,
                restoreLost: yk,
                adapterRemembered: Ek,
                error: Uk,
                context: AU,
                session: oE(kk.sunShadowsHeld()),
                hiddenRestores: pj.c.restored,
                hiddenKillRetry: Ak
              }), (0, Hw.y)();
              const Dk = (0, Ck.i)();
              let bk = !1;
              const Bk = () => {
                bk || (bk = !0, Tk && "lost" !== ck ? hC() : MU.reload(hC, Tk))
              };
              let Ik = null;
              const dk = (0, Ck.A)((() => {
                null !== Ik && clearTimeout(Ik), Dk ? setTimeout(Bk, mC) : Bk()
              }));
              !bk && Dk && (Ik = setTimeout((() => {
                dk(), Bk()
              }), PC))
            }(gk, kk, Rk, jk, Gk, Ek)
          },
          onEnvEvent: kk => {
            var Rk;
            kk.kind === Yr.R.SkyImages ? null === (Rk = jy) || void 0 === Rk || Rk.onEvent(kk.payload) : kk.kind === Yr.R.EnvLighting && (ry = 1 === kk.payload[0])
          },
          onImages: kk => {
            var Rk;
            null === (Rk = Yy) || void 0 === Rk || Rk.onEvent(kk)
          },
          onModelRequest: kk => {
            var Rk;
            null === (Rk = Mc) || void 0 === Rk || Rk.request(kk)
          },
          onModelTaken: (kk, Rk) => {
            var jk;
            null === (jk = Mc) || void 0 === jk || jk.taken(kk, Rk)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(kk, Rk) {
                const jk = ac;
                if (null === jk || kk.isStopped) return;
                jk.restore((kk => {
                  (0, Pr.reportTerrainTextureFailure)(kk, Rk)
                })).then((Rk => {
                  !1 !== Rk || kk.isStopped ? !0 === Rk && console.info(`${eT} terrain textures handed over again after the renderer lost them`) : console.warn(`${eT} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(gk, hk)
            }))
          },
          onKeepAlive: kk => {
            const Rk = null === ty ? void 0 : Xy.get(ty);
            void 0 !== Rk && vQ(Rk, kk)
          },
          onSends: () => {
            ! function(kk) {
              const Rk = performance.now();
              if (kk.forEachNetOut(BE), GE(kk), (0, lr.W)(kk, {
                  worldgen: fc,
                  mesh: uc
                }), null !== SU) try {
                SU.sendsWent(kk, Rk, performance.now())
              } catch (uR) {
                sC(uR)
              }
            }(gk)
          }
        }, "webgpu" === Ek);
        if (qc = gk, null === (Qk = uj.wasmNetReady) || void 0 === Qk || Qk.call(uj, (() => gk.isStopped ? 0 : gk.netKeptFrames)), null !== kk) {
          gk.setAntiCheatProbes(iT(sR.o, kk.checks)), kk.watchHeld(sT.CoreFrame, (() => gk.frame)), kk.watchHeld(sT.GlueFrame, (() => mk.frame));
          const Rk = function(kk, Rk) {
            const jk = new VT(Rk);
            let rk = !1;
            jk.vA(kk.vA());
            const Yk = (0, JQ.jb)((() => {
              jk.vA(kk.vA())
            }), uT);
            let Qk = 6 * (0, JQ.Y)() | 0;
            const wk = () => {
              ++Qk < 6 || (Qk = 0, kk.checks.stackCheck() && (rk = !0))
            };
            (0, tT.i)(wk);
            const Tk = () => {
              const Rk = kk.checkPadCall();
              0 !== Rk && jk.setFlags(Rk)
            };
            return (0, oT.e)(Tk), {
              onSend: wk,
              beforeFrame: () => {
                rk && jk.originStackHit() && (rk = !1)
              },
              onEvent: Rk => {
                const rk = kk.checkEvent(Rk);
                jk.value(Yr.h.ProbeUsedProp, kk.usedProp()), 0 !== rk && jk.setFlags(rk)
              },
              stop: () => {
                (0, JQ.lb)(Yk), (0, tT.f)(wk), (0, oT.c)(Tk)
              }
            }
          }(kk, ((kk, Rk, jk) => {
            let rk = !1;
            return vE(gk, (() => {
              rk = gk.rings.input.writeRecord(Yr.sb.AntiCheat, kk, Rk, jk, 0)
            })), rk
          }));
          gk.isStopped ? Rk.stop() : Wc = Rk
        }
        Lc = (kk, Rk, jk) => gk.rings.cmd.writeCmd(kk, Rk, jk), Dc = kk => gk.rings.cmd.growForCmd(kk), ay = !1, FC(), (0, kR.s)(gk, {
          core: mk,
          memory: sR.o,
          staleOr: (kk, Rk, jk, rk) => hE({
            site: kk,
            error: Rk
          }, jk, rk),
          reportReplayFault: (kk, Rk) => {
            (0, Pr.reportReplayFault)(kk, Rk, zc)
          },
          reportCameraFault: kk => {
            (0, Pr.reportCameraDirectorFault)(kk, zc)
          },
          audio: pc,
          options: jj.c,
          onNetEvent: uC,
          sessionInfo: kk => {
            var Rk;
            return (null === (Rk = fy) || void 0 === Rk ? void 0 : Rk.conn) === kk ? fy.info : null
          },
          onEventOverflow: iA,
          replayShaderPack: kk => {
            var Rk;
            null === (Rk = Ty) || void 0 === Rk || Rk.replay(kk)
          },
          hasPackModel: kk => {
            var Rk, jk;
            return null !== (null !== (Rk = null === (jk = HC()) || void 0 === jk ? void 0 : jk.modelUrl(kk)) && void 0 !== Rk ? Rk : null)
          },
          connectionSuspended: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = sy) || void 0 === Rk ? void 0 : Rk.resume.isResuming()) && void 0 !== kk && kk
          },
          beforeWrite: () => (!ly && gk.rings.net.cursor > 0 && WC(gk, !1, "all"), !gk.isStopped),
          beforeOp: () => (!ly && gk.netWrittenSinceFrame > 0 && WC(gk, !1, "budget"), !gk.isStopped)
        }), (0, Mk.H)({
          lockPointer: () => {
            if (!jQ(Ik)) return !1;
            try {
              Promise.resolve(Ik.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, oR.d)()
          },
          leaveGame: () => {
            fA()
          },
          canvas: () => Ik
        }), Oc = (0, Mk.v)((() => {
          var kk;
          const Rk = (0, kR.i)();
          null === (kk = (0, kR.o)()) || void 0 === kk || kk.followCursorAim(!0 === (null === Rk || void 0 === Rk ? void 0 : Rk.isSessionLive) ? Rk : null)
        })), Hy && gk.setUiPrefs(Hy);
        Zy && gk.setEnvPrefs(Zy);
        oy && gk.setLookPrefs(oy);
        const ek = Nw ? vw(Nw.preventMovement) : null;
        ek && OA(ek);
        const Wk = (0, ir.k)(),
          Ok = (0, ir.i)(gk, Wk);
        gc = Wk.basis, (0, QY.f)((0, Wr.c)(null === Ok ? null : (0, fr.t)(Ok), (0, Wr.h)())), hc = Ok;
        const RR = hR();
        let jR = 1 / 0,
          rR = !0,
          YR = Wk.shedFootprintBytes;
        const QR = new kw.e(RR, (() => mk.qE()), (kk => {
          gk.crash(lr.r, kk)
        }));
        Pc = QR, mc = QR, (0, Mr.m)(xE), null !== Ok && QR.setCeiling(Math.min((0, kw.l)(Ok), jR, (0, ir.l)()));
        if (rR) {
          QR.setShed((kk => {
            const Rk = gk.shedMemory("joinReserve" !== kk && "gcPressure" !== kk);
            return null !== Rk && (null === hc || Rk < hc) && (hc = Rk, (0, QY.f)((0, Wr.c)((0, fr.t)(Rk), (0, Wr.h)()))), Rk
          }), ((kk, Rk, jk) => {
            1 === Rk ? (0, Pr.reportMemoryShed)(kk, jk, zc) : console.warn(`${eT} wasm memory: shed again (${kk}): shed ${Rk}`, jk.wasmMemoryShed)
          }), (() => gk.addDistanceInUse())), QR.setShedUntilBallast();
          const kk = (0, Br.pb)(uk),
            Rk = new jT.d(YR, {
              storedChunks: () => mk.eW(),
              gpuBytes: () => {
                var Rk;
                return null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.rM()) && void 0 !== Rk ? Rk : 0
              },
              jsHeapBytes: jT.m,
              jsHeapFloorBytes: (0, jT.j)((0, jY.d)())
            });
          QR.setFootprint(Rk), AT(Rk), (0, bw.k)({
            footprint: () => {
              var kk, jk;
              return null !== (kk = null === (jk = Rk.last()) || void 0 === jk ? void 0 : jk.totalBytes) && void 0 !== kk ? kk : null
            },
            sheds: () => QR.shedCount
          }), (0, rY.h)("wasm", QR, qE)
        }
        window.addEventListener("pagehide", NE), document.addEventListener("visibilitychange", jE), window.addEventListener("pagehide", rE), window.addEventListener("pagehide", gC), window.addEventListener("pagehide", eC), !1;
        const [wR, TR] = (0, gr.c)(), cR = (0, bw.e)();
        FU = (0, Wr.k)((kk => {
          const Rk = (0, Wr.q)(kk, (0, Wr.h)());
          cR.setTarget(Rk);
          const jk = (0, Dw.j)(Rk, cR.distanceCeiling());
          return gk.setChunkAddDistance(jk.horizontal, jk.vertical)
        }), {
          horizontal: wR,
          vertical: TR
        }), gk.setAmbientOcclusion(!0 !== Pk.k.getItem("disableAmbientOcclusion")), gk.setPoseLod(!0 !== Pk.k.getItem(sk._)), gk.setReleaseHiddenDayNight(function(kk, Rk) {
          return "ios" === kk || "rust_webgl1" === Rk
        }((0, kY.pageOperatingSystem)(), (0, Hw.K)())), gk.setDebugLog(Yr.H.Look, !0), gk.setDebugLog(Yr.H.CameraSet, !0), (0, DT.startLookDebug)("wasm", {
          look: () => gk.takeDebugLog(Yr.H.Look),
          cameraSets: () => gk.takeDebugLog(Yr.H.CameraSet)
        }), (0, JY.s)("remesh") && (gk.setDebugLog(Yr.H.Remesh, !0), yR = () => gk.takeDebugLog(Yr.H.Remesh), lT = new dT((0, bT.l)(), yR));
        var yR;
        const UR = function(kk, Rk, jk, rk) {
          const Yk = new lQ,
            Qk = kk => Pk.k.getItem(kk);
          Yk.sync(Qk, Rk), (0, lj.Z)();
          const wk = (0, ck.p)("customBindingsChanged", (() => {
            Yk.sync(Qk, Rk)
          }));
          (0, EY.k)(Rk);
          const Tk = new Set,
            yk = (0, Mk.v)((() => {
              var kk;
              Tk.size > 0 && (0, GY.o)() && !0 === (null === (kk = (0, kR.i)()) || void 0 === kk ? void 0 : kk.localPlayerAlive()) && ck.l.EA("usedKeyboard")
            })),
            Uk = CQ.d.heldSizer((() => (0, Pj.l)(kk))),
            Ak = UQ(kk, Rk, {
              prevents: kk => Yk.prevents(kk) && !(0, GY.O)(),
              keyPressed: kk => {
                Yk.moves(kk) && (Tk.add(kk), (0, GY.o)() ? ck.l.EA("usedKeyboard") : AY.g && (0, SR.j)(SR.c.get("gameState")) && !(0, GY.z)() && ck.l.EA(Lk.U))
              },
              keyReleased: kk => {
                Tk.delete(kk)
              },
              keysReleased: () => {
                Tk.clear()
              },
              resized: () => {
                qQ.f.measure(kk.getBoundingClientRect()), (0, EQ.n)()
              },
              sizeCanvas: Uk,
              watchRenderScale: Rk => {
                const jk = (0, Pj.p)(kk, Rk),
                  rk = CQ.d.onRelease(Rk),
                  Yk = AQ.c.onRelease(Rk);
                return () => {
                  jk(), rk(), Yk()
                }
              },
              coverHeld: () => AQ.c.isHeld(),
              touchStarting: () => {
                qQ.f.measure(kk.getBoundingClientRect())
              },
              viewShown: jk,
              touchUiShown: () => SR.c.get("isTouchScreen"),
              ctrlCombosAreGames: GY.o,
              inspect: (kk, Rk, jk) => {
                Yk.checks(Rk, jk) && rk(kk)
              },
              canLock: () => jQ(kk)
            }),
            Ck = (0, Zr.b)(Rk);
          return () => {
            wk(), yk(), (0, EY.k)(null), Ck(), Ak()
          }
        }(Ik, ((kk, Rk, jk, rk, Yk) => {
          vE(gk, (() => {
            gk.rings.input.writeRecord(kk, Rk, jk, rk, Yk)
          })), !Sy && (0, FQ.g)(kk, Yk) && (0, FQ.d)((() => {
            qc !== gk || wA || gk.isStopped || !DE() || WC(gk, !1, "budget", !1)
          }))
        }), (() => RA), (kk => {
          var Rk;
          null === (Rk = Wc) || void 0 === Rk || Rk.onEvent(kk)
        }));
        if (gk.isStopped) return UR(), null;
        vc = UR;
        const AR = () => !gk.isStopped && !QA;
        if (gk.isStopped) return null;
        yA = (0, sR.K)((() => {
          "call" === (0, sR.m)() && gk.crash(lr.B, (0, sR.l)())
        }));
        const CR = (0, lr.Z)(gk.rings.worker, (() => {
          WC(gk, !1, document.hidden ? "all" : "budget")
        }));
        fc = function(kk, Rk, jk) {
          return fE().then((kk => {
            let {
              prefetchWorldgenWorker: Rk
            } = kk;
            Rk()
          }), (() => {})), new zT({
            module: (0, sR.r)(),
            decodeSettings: kk => {
              const Rk = (0, kR.o)();
              if (null === Rk) throw new Error("no game code to decode the world-gen seed with");
              return Rk.decodeMapSettings(kk)
            },
            loadWorker: iE,
            onMapWithoutWorldgen: () => {
              VE((kk => {
                let {
                  stopWorldgenWorkerPrefetch: Rk
                } = kk;
                Rk()
              }))
            },
            onLoadFailed: kk => {
              (0, Pr.reportWorldgenLoadFailure)(kk, zc)
            },
            onWorkerLost: (kk, Rk) => {
              !async function(kk, Rk, jk) {
                const rk = kk === KT || kk.startsWith(aT);
                if (!rk || Rk) return void jk.lA(rk);
                const Yk = () => {
                  jk.lA(!0)
                };
                let Qk;
                try {
                  Qk = await jk.scriptUrl()
                } catch {
                  return void Yk()
                }
                await jk.staleOr({
                  site: lr.M,
                  error: new Error(`a world-gen worker's load failed (${kk}): ${Qk}`),
                  urls: [Qk]
                }, Yk)
              }(kk, Rk, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: kk
                  } = await fE();
                  return kk()
                },
                staleOr: (kk, Rk) => hE(kk, Rk, {
                  stillWanted: jk
                }),
                lA: Rk => {
                  (0, Pr.reportWorldgenWorkerLost)(kk, Rk, zc, {
                    build: (0, tQ.i)(),
                    ageMs: (0, Or.H)()
                  })
                }
              })
            },
            onStartTimeout: kk => {
              (0, Pr.reportWorkerStartTimeout)(lr.M, kk, zc)
            },
            onGaveUp: kk => {
              (0, Pr.reportWorldgenGaveUp)(kk, zc)
            },
            onMemoryStats: kk => {
              var Rk;
              null === (Rk = Pc) || void 0 === Rk || Rk.noteWorldgen(kk)
            },
            onMemoryGone: () => {
              var kk;
              null === (kk = Pc) || void 0 === kk || kk.worldgenGone()
            },
            write: (jk, rk, Yk, Qk, wk) => {
              vE(kk, (() => {
                kk.rings.worker.writeWorkerRecord(jk, rk, Yk, 0, Qk, wk) || kk.crash(lr.M, `a world-gen record of kind ${rk} did not fit the worker-in ring`)
              })), Rk()
            }
          })
        }(gk, CR, AR), uc = function(kk, Rk) {
          return new WQ({
            module: (0, sR.r)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: kk
              }, Rk] = await Promise.all([jk.e(60).then((() => jk(56358))), Promise.resolve().then((() => jk(117))).then((kk => {
                let {
                  isMobile: Rk
                } = kk;
                return Rk()
              }), (() => !1))]);
              return {
                create: kk,
                count: (0, Ej.b)(Rk),
                maxKeptLightStates: Rk || (0, Cj.n)() ? 1 : void 0
              }
            },
            write: (jk, rk, Yk, Qk, wk, Tk) => {
              (0, EQ.k)(), vE(kk, (() => {
                kk.rings.worker.writeWorkerRecord(jk, rk, Yk, Qk, wk, Tk) || kk.crash(lr.v, `a meshing record of kind ${rk} did not fit the worker-in ring`)
              })), Rk()
            },
            onWorkerLost: kk => {
              (0, Pr.reportWorkerLost)(lr.v, kk, zc)
            },
            onLightFault: (kk, Rk) => {
              (0, Pr.reportLightFault)(kk, Rk, zc)
            },
            onStartTimeout: kk => {
              (0, Pr.reportWorkerStartTimeout)(lr.v, kk, zc)
            },
            onMemoryStats: (kk, Rk) => {
              var jk;
              null === (jk = Pc) || void 0 === jk || jk.noteMeshWorker(kk, Rk)
            },
            onMemoryGone: kk => {
              var Rk;
              null === (Rk = Pc) || void 0 === Rk || Rk.meshWorkerGone(kk)
            },
            fail: (Rk, jk) => {
              const rk = () => {
                kk.crash(lr.v, void 0 === jk ? Rk : new Error(Rk, {
                  cause: jk
                }))
              };
              void 0 !== jk ? hE({
                site: lr.v,
                error: jk
              }, rk) : rk()
            }
          })
        }(gk, CR), sA();
        const ER = (0, Lw.p)(yj.clientSideServerUrls.staticUrl, {
            onTableFailed: kk => {
              hE({
                site: Pr.MODEL_FEED_SITE,
                error: kk
              }, (() => {}), {
                stillWanted: AR
              })
            },
            packUrl: kk => {
              var Rk, jk;
              return null !== (Rk = null === (jk = HC()) || void 0 === jk ? void 0 : jk.modelUrl(kk)) && void 0 !== Rk ? Rk : null
            }
          }),
          GR = function(kk, Rk, jk) {
            const rk = jk => {
              var rk, Yk;
              return null !== (rk = null === (Yk = Rk()) || void 0 === Yk ? void 0 : Yk.drawnUrl(jk)) && void 0 !== rk ? rk : kk.url(jk)
            };
            return (0, Ew.l)((0, jw.r)(rk), jk)
          }(ER, (() => Mc), HC),
          LR = cR.sessionPace(),
          DR = new jw.h(GR, (kk => {
            console.warn(`${eT} image ${kk.key.kind}:${kk.key.index}:${kk.key.word} failed`, kk.error)
          }), {
            pace: LR
          });
        Yy = DR, Qy = new Uw(gk, GR, ((kk, Rk) => {
          void 0 === Rk ? console.warn(`${eT} ${kk}`) : oC(kk, Rk)
        }));
        const bR = new Cw.i(ER, function(kk, Rk) {
          let rk = !1,
            Yk = null,
            Qk = null;
          const wk = {
              onUnavailable: (jk, rk) => {
                Qk ??= hE({
                  site: Pr.MODEL_POOL_SITE,
                  error: jk,
                  urls: rk
                }, (() => {
                  (0, Pr.reportModelPoolFailure)(jk, kk)
                }), {
                  stillWanted: Rk
                })
              },
              onWorkerLost: Rk => {
                (0, Pr.reportWorkerLost)(Pr.MODEL_POOL_SITE, Rk, kk)
              },
              onModuleRetry: (Rk, jk) => {
                (0, Pr.reportModelsModuleRetry)(Rk, jk, kk)
              }
            },
            Tk = jk.e(62).then((() => jk(56361))).then((kk => {
              let {
                pageModelPool: Rk
              } = kk;
              if (rk) return null;
              const jk = Rk(wk);
              return Yk = jk.unlisten, ky = jk.pool, sA(), jk.pool
            }), (kk => (rk || wk.onUnavailable(kk, void 0), null)));
          return Ry = () => {
            var kk;
            rk = !0, null === (kk = Yk) || void 0 === kk || kk(), ky = null
          }, (kk, Rk) => Tk.then((jk => {
            var rk;
            return null !== (rk = null === jk || void 0 === jk ? void 0 : jk.build(kk, Rk)) && void 0 !== rk ? rk : (0, Bw.r)(kk, "the model workers did not load")
          })).then((kk => null !== Qk && (0, Bw.j)(kk) ? Qk.then((() => kk)) : kk))
        }(hk, AR), (kk => {
          kk.startup ? (lE(), hE({
            site: Pr.MODEL_FEED_SITE,
            error: kk.error,
            urls: "" === kk.url ? void 0 : [kk.url]
          }, (() => {
            (0, Pr.reportModelFailure)(kk, hk)
          }))) : (0, Pr.reportModelFailure)(kk, hk)
        }), {
          pace: LR,
          onWritten: (kk, Rk) => {
            DR.glbWritten(kk, Rk)
          },
          onTaken: (kk, Rk) => {
            DR.glbTaken(kk, Rk)
          },
          onPackFileFailed: (kk, Rk) => {
            console.warn(`${eT} the texture pack's model file ${kk} failed: the shipped one loads`, Rk)
          }
        });
        Mc = bR;
        const BR = new ww.f(gk);
        ac = BR, BR.swap((kk => {
          const Rk = () => {
            (0, Pr.reportTerrainTextureFailure)(kk, hk)
          };
          if (HU) return void Rk();
          const jk = () => !HU,
            rk = null === kk.url ? void 0 : [kk.url];
          hE({
            site: lr.J,
            error: kk.error,
            urls: rk
          }, Rk, {
            stillWanted: jk
          })
        })).then((kk => {
          null !== kk && (kk || gk.isStopped || console.warn(`${eT} the core refused the terrain textures: terrain draws untextured`), Ey(gk))
        }));
        const IR = new jr(gk, ((kk, Rk) => {
          console.warn(`${eT} ${kk}`, ...void 0 === Rk ? [] : [Rk])
        }));
        IR.feed(), null !== Ek && function(kk, Rk, rk, Yk, Qk, wk) {
          let Tk = null,
            yk = null,
            Uk = !1;
          const Ak = {
            textures: null,
            stop: () => {
              var kk, Rk;
              Uk = !0, null === (kk = yk) || void 0 === kk || kk(), null === (Rk = Tk) || void 0 === Rk || Rk(), Gw.b.setSettled(null), null !== Fc && SA.clear(Fc)
            }
          };
          Kc = Ak, yk = tC().follow((yk => {
            null !== yk && Promise.all([jk.e(308), jk.e(65)]).then((() => jk(56335))).then((jk => {
              let {
                PackTextures: Ck
              } = jk;
              if (Uk || kk.isStopped) return;
              const Ek = new Ck({
                feed: yk,
                terrain: Rk,
                backend: rk,
                stopped: () => kk.isStopped,
                landed: () => {
                  Ey(kk)
                },
                packSwapped: () => {
                  (0, Ew.j)(Yk), wk.feed((() => async function(kk) {
                    const Rk = null === kk ? null : await kk.averageColours;
                    return null === Rk ? rr() : Rr(Rk)
                  }(Ek.assets))), (0, Aw.k)(Ek.files()), Qk.refresh().then((kk => {
                    null !== kk && console.info(`${eT} texture pack models: ${kk.resent} of ${kk.delivered} files written again, ${kk.refetched} refetched`)
                  }))
                },
                settled: (kk, Rk, jk) => {
                  var rk;
                  (Gw.b.setSettled({
                    state: kk,
                    files: Rk
                  }), function(kk, Rk, jk) {
                    const rk = null === kk.gameSource && (0, mr.f)(kk.pack);
                    if (null === Rk) return;
                    const Yk = (0, ur.i)(Rk.error),
                      Qk = rk ? "settings" : Rk.source;
                    ck.l.EA(ur.e, {
                      failure: Yk,
                      source: Qk,
                      pack: hr(kk)
                    }), (0, Pr.reportTexturePackKeptOut)(Qk, Yk, Rk.error, jk)
                  }(kk, jk, zc), null === jk) && function(kk) {
                    const Rk = Fc;
                    null !== Rk && SA.apply(Rk, kk).then((Rk => {
                      Rk && kk && console.info(`${eT} the texture pack's animations are in (${Object.keys(kk).length} files)`)
                    }))
                  }(null === (rk = kk.pack) || void 0 === rk ? void 0 : rk.animations)
                },
                settling: () => {
                  Gw.b.setSettled(null)
                },
                warn: oC,
                maxTextureSize: () => Promise.resolve((0, Br.Nb)(document.createElement("canvas")))
              });
              Ak.textures = Ek, Tk = Ek.start()
            }), (kk => {
              console.warn(`${eT} the texture pack's terrain didn't load: the built atlas stays`, kk)
            }))
          }))
        }(gk, BR, Ek, DR, bR, IR);
        const qR = () => {
            gk.setTextureLayers("")
          },
          nR = kk => {
            (cj ??= jk.e(80).then((() => jk(56364))).then((kk => {
              let {
                TEXTURE_NAMES: Rk
              } = kk;
              return Rk
            }), (kk => {
              throw cj = null, kk
            })), cj).then((kk => {
              gk.setTextureLayers(kk) || gk.isStopped || (console.warn(`${eT} the core refused the texture names: textured Boxes draw textureNotFound`), qR())
            }), (Rk => {
              if (gk.isStopped) return;
              const [jk, ...rk] = kk;
              void 0 === jk ? hE({
                site: Pr.TEXTURE_NAMES_SITE,
                error: Rk
              }, (() => {
                console.warn(`${eT} the texture names didn't load, so textured Boxes draw textureNotFound`, Rk), qR()
              }), {
                stillWanted: AR
              }) : setTimeout((() => {
                nR(rk)
              }), jk)
            }))
          };
        if (nR(Cc), null !== Ek && !await async function(kk, Rk, jk, rk, Yk, Qk) {
            var wk;
            const Tk = (0, Br.pb)(jk);
            if (null === Tk) return kk.crash(OT, new Error(`this ${rk} build has no openRenderer`)), !1;
            let ck;
            CU = Tk, (0, qj.g)(Tk);
            try {
              var yk, Uk, Ak, Ck;
              const wk = null !== (yk = null === (Uk = lc) || void 0 === Uk ? void 0 : Uk.pagePreviews()) && void 0 !== yk ? yk : null,
                Ek = null !== (Ak = null === (Ck = lc) || void 0 === Ck ? void 0 : Ck.previewModule(jk)) && void 0 !== Ak ? Ak : null;
              if (null === wk || null === Ek) {
                null === wk || void 0 === wk || wk.endSession(!1), ck = (0, Pj.g)().sampleCount, await (0, Br.l)(Rk, Tk, Qk, zC, ck, await Yk), bj.b.noteOpened();
                const kk = (0, Br.D)(jk);
                null === kk && console.warn(`${eT} this ${rk} build has no image registry: sky and model images won't show`), (0, Qw.f)(kk)
              } else {
                (0, Hw.h)() && await (0, lR.n)();
                const jk = (0, Hw.O)();
                if (null !== jk) {
                  const Rk = (0, dr.n)(Tk),
                    rk = `${jk.why}${void 0===Rk?"":` (${Rk.message})`}`;
                  return kk.crash(Pr.RENDER_RELOAD_SITE, jk.webgpu ? new Error(rk) : new Pr.GraphicsLostError(rk)), !1
                }
                ck = await wk.bindSession(Ek, Rk, (async kk => (0, Br.T)(Tk, OT, Qk, kk, zC, await Yk)))
              }
            } catch (uR) {
              return function(kk) {
                if (!kA || !(0, Ir.l)(kk) || (0, Hw.h)()) return !1;
                if (!(0, MR.l)()) return MR.u && (kk.message += nC), !1;
                return (0, MR.B)(), (0, Pr.reportGlOpenReload)(kk.message), KC(), aC(`the renderer couldn't open (${kk.message})`), !0
              }(uR) || kk.crash(OT, uR), !1
            }(function(kk, Rk) {
              const jk = kk,
                {
                  requestCapture: rk,
                  takeCapture: Yk
                } = jk;
              if ("function" !== typeof rk || "function" !== typeof Yk) return;
              const Qk = {
                request() {
                  rk.call(jk, Rk)
                },
                take() {
                  var kk;
                  return null !== (kk = Yk.call(jk)) && void 0 !== kk ? kk : null
                }
              };
              window[Pw] = Qk
            })(Rk, ck), dU = ck, yU = !0;
            const Ek = performance.now();
            return AU.boundAtMs = null !== (wk = (0, Hw.Q)()) && void 0 !== wk ? wk : Ek, AU.indirectHangs = (0, Hw.G)(), AU.restoresSkipped = (0, Hw.T)(), console.info(`${eT} ${rk} renderer bound at ${Math.round(Ek)} ms`), !kk.isStopped
          }(gk, mk, uk, Ek, Dk, dk)) return null;
        cy = "webgl" === Ek ? (0, gw.e)(uk) : null;
        const KR = cy;
        null !== KR && (0, ew.l)((() => KR.pB()));
        null !== cy && null !== Bk && cy.ensure(Bk).catch((kk => {
          console.warn(`${eT} WebGL2's ${Bk} look did not load: a join asks again`, kk)
        }));
        null !== Ek && null !== lk && (qU = new OY(lk, dk !== Ik, {
          runMid: kk => wA || Sy ? Yr.Jb.Refused : gk.renderMid(kk),
          midRefusal: kk => wA || Sy ? Dy : gk.midRefusal(kk),
          inGame: () => RA && LE() && VC()
        }));
        if (null !== Ek) {
          var aR, pR, zR;
          (0, gR.s)(Ek);
          const kk = function(kk, Rk, jk) {
            return {
              canvas: Rk,
              maxTextureSize: aw,
              oA: jk,
              resize: (kk, Rk, jk) => {
                (0, EY.t)(Yr.sb.Resize, 0, kk / jk, Rk / jk, (0, EY.g)(jk))
              },
              restoreSize: () => {
                const Rk = (0, Pj.l)(kk);
                null !== Rk && (0, EY.t)(Yr.sb.Resize, 0, Rk.cssWidth, Rk.cssHeight, (0, EY.g)(Rk.renderScale))
              },
              onFrameDrawn: kk => (pw.add(kk), () => {
                pw.delete(kk)
              })
            }
          }(Ik, dk, (() => !gk.isStopped && LE()));
          UU = kk, jk.e(289).then((() => jk(38923))).then((Rk => {
            let {
              devTools: jk
            } = Rk;
            gk.isStopped || jk.setHost(Fw(kk))
          }), (kk => {
            console.warn(`${eT} the developer tools didn't load: no captures this session`, kk)
          }));
          const Rk = "webgpu" === Ek && null !== (aR = null === Ak || void 0 === Ak || null === (pR = Ak.adapter) || void 0 === pR ? void 0 : pR.vendor) && void 0 !== aR ? aR : null;
          lU = {
            backend: Ek,
            canvas: dk,
            element: Ik,
            fallbackReason: null !== (zR = null === Ak || void 0 === Ak ? void 0 : Ak.reason) && void 0 !== zR ? zR : null,
            adapterVendor: Rk
          }, fC();
          try {
            (0, EQ.v)(Ek, dk, Rk)
          } catch (uR) {
            (0, EQ.x)(), console.error(`${eT} the quality steps didn't start`, uR)
          }
        }
        const {
          storagePullBreaks: FR,
          splitPassBreaks: HR
        } = await Dk;
        HR && console.warn(`${eT} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const ZR = function(kk, Rk, jk) {
          var rk;
          const Yk = null !== (rk = null === kk || void 0 === kk ? void 0 : kk.reason) && void 0 !== rk ? rk : "none";
          return Ww.has(Yk) ? {
            messageKey: Rk ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Yk && "override" === (null === kk || void 0 === kk ? void 0 : kk.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Ow.has(Yk) && !jk ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Ak, (0, Bj.m)(), (0, dj.d)());
        if ((0, JY.s)("webgpuloss")) {
          var XR, xR;
          const kk = {
            backend: Ek,
            reason: null !== (XR = null === Ak || void 0 === Ak ? void 0 : Ak.reason) && void 0 !== XR ? XR : null,
            source: null !== (xR = null === Ak || void 0 === Ak ? void 0 : Ak.source) && void 0 !== xR ? xR : null,
            storagePullBreaks: FR,
            noWebGpu: ZR.messageKey
          };
          (0, LT.e)((Rk => {
            Rk.noteWasmPick(kk)
          }))
        }
        const JR = "webgpu" === Ek || "webgl" === Ek && (hw.e || (0, mw.u)());
        if (Ty = (0, dR.i)(JR ? gk : null, JR && null !== (wk = null === (Tk = lc) || void 0 === Tk ? void 0 : Tk.pagePreviews().ZC) && void 0 !== wk ? wk : null, ZR, oC, Ak, JR ? cy : null), wA) return null;
        if (QR.reserveAtJoin((0, kw.i)(null !== Ok && void 0 !== Ok ? Ok : fr.k)), gk.isStopped) return null;
        const vR = function() {
            const kk = (0, sw.k)();
            return null === kk ? null : new uw(kk)
          }(),
          fR = kk => {
            var Rk, jk;
            if (qc === gk) {
              if (By = performance.now(), Iy = !1, null !== vR && void 0 !== vR && vR.skips(kk, VC())) return qy++, void requestAnimationFrame(fR);
              if (null === (Rk = qU) || void 0 === Rk || Rk.animationFrame(kk), null !== SU) try {
                SU.animationFrame(kk)
              } catch (uR) {
                sC(uR)
              }
              if (function(kk, Rk) {
                  return Rk && !wA && !Sy && DE() && LE() && kk.framePaces(performance.now())
                }(gk, RA)) {
                var rk;
                if (qy++, vU.animationFrame(By, "paced", RA), gk.writePendingInput(), (0, Mk.f)(kk, OC), iC(!1, kk), null !== SU) try {
                  SU.framePaced()
                } catch (uR) {
                  sC(uR)
                }
                return null === (rk = qU) || void 0 === rk || rk.afterAnimationFrame(kk, "paced", By), void requestAnimationFrame(fR)
              }
              WC(gk, RA, "budget", !0, "animationFrame") && (vU.animationFrame(By, gk.lastFrameKind, RA), (0, Sj.d)(gk.lastFrameKind) && LE() && (0, Mk.f)(kk, OC), iC(RA && hU, kk), WU.frame(gk.lastFrameKind, RA && LE(), kk), OU.frame(gk.lastFrameKind, RA && LE()), (0, Sj.b)(gk.lastFrameKind) && Bj.I.drew(), zE(gk), QR.afterFrame(), null === (jk = qU) || void 0 === jk || jk.afterAnimationFrame(kk, gk.lastFrameKind, By), requestAnimationFrame(fR))
            }
          },
          iR = () => {
            requestAnimationFrame(fR), gk.warmBeforeJoin((0, XQ.c)(null), lr.p.Home)
          };
        ! function(kk, Rk) {
          return function(kk, Rk, jk) {
            return "after_answer" === jk && kk && "webgpu" !== Rk
          }(kk, Rk, wj.c.wasm_boot_after_matchmake_v1)
        }(kA, Ek) ? iR(): (0, Yj.f)(Gc).then((() => {
          wA || gk.isStopped || iR()
        }));
        0 === CA && function(kk) {
          if (kk.has("inputLog") && (0, SQ.j)((kk => {
              let {
                action: Rk,
                down: jk,
                press: rk
              } = kk;
              console.info(`${nQ} input ${Rk} ${jk?"down":"up"} press ${rk} at ${performance.now().toFixed(1)}`)
            })), kk.has("inputDump")) {
            const kk = [];
            KQ = kk, Object.assign(window, {
              bloxdInputDump: () => kk.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return ec = function(kk) {
          let Rk = null;
          const jk = () => {
              null !== Rk && (clearInterval(Rk), Rk = null)
            },
            rk = () => {
              document.hidden ? Rk ??= setInterval((() => {
                PE(kk) || jk()
              }), Ac) : jk()
            };
          return document.addEventListener("visibilitychange", rk), rk(), () => {
            jk(), document.removeEventListener("visibilitychange", rk)
          }
        }(gk), gk
      })(kk).then((kk => {
        var jk;
        (Rk(zc), Xc(null !== kk), null !== kk ? (nk = performance.now(), Nk("ok"), fU.reach("core_ready", performance.now())) : (Jk(), fU.done()), Zc(kk), null === kk) ? null === (jk = lc) || void 0 === jk || jk.pagePreviews().endSession(null === (0, sR.m)()): Cy("booted")
      }), (kk => {
        Rk(zc), Xc(!1), Jk(), fU.done(), Zc(null), KE({
          site: MT,
          error: kk,
          header: null
        }, zc)
      }))
    }

    function lA() {
      const kk = Fc;
      null !== kk && GA().then((Rk => {
        let {
          pageBuiltInAnimationPack: jk
        } = Rk;
        jk().provide(kk)
      }), (kk => {
        console.warn(`${eT} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, kk)
      }))
    }
    const SA = new class {
      constructor(kk) {
        this.deps = kk, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(kk, Rk) {
        return this.load(kk, Rk, 0)
      }
      async load(kk, Rk, jk) {
        var rk;
        const Yk = ++this.latest,
          Qk = this.deps.compiler;
        if (void 0 === Rk || null === Rk || "object" !== typeof Rk || 0 === Object.keys(Rk).length || null === Qk) return this.drop(kk), !1;
        if ((null === (rk = this.held) || void 0 === rk ? void 0 : rk.module) === kk && (0, Er.Dd)(this.held.files, Rk)) return !1;
        try {
          const [jk, rk] = await Promise.all([Qk(), this.deps.builtIns()]);
          if (Yk !== this.latest) return !1;
          const wk = await jk(Rk, br, {
            builtIns: rk
          });
          if (Yk !== this.latest) return !1;
          const Tk = this.call(kk, wk);
          if (void 0 === Tk) throw new Dr("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: kk,
              files: Rk
            },
            function(kk) {
              for (let Rk = 0; Rk + 2 < kk.length; Rk += 3) {
                ("error" === kk[Rk] ? console.error : console.warn)(`Animation for the texture pack: ${kk[Rk+1]}: ${kk[Rk+2]}`)
              }
            }(Tk), !0
        } catch (Tk) {
          var wk;
          if (Yk !== this.latest) return !1;
          this.drop(kk), 0 === jk && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Tk);
          const rk = (null !== (wk = this.deps.retryAfterMs) && void 0 !== wk ? wk : Lr)[jk];
          return void 0 === rk || Tk instanceof Dr || (0, Gr.i)(kk) || setTimeout((() => {
            Yk === this.latest && this.load(kk, Rk, jk + 1)
          }), rk), !1
        }
      }
      call(kk, Rk) {
        try {
          return kk.dW(Rk)
        } catch (jk) {
          throw (0, Gr.m)(kk, jk), jk
        }
      }
      clear(kk) {
        this.latest++, this.drop(kk)
      }
      drop(kk) {
        const Rk = this.held;
        if (this.held = null, (null === Rk || void 0 === Rk ? void 0 : Rk.module) === kk && !(0, Gr.i)(kk)) try {
          this.call(kk, null)
        } catch {}
      }
    }({
      compiler: yr.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: kk
        } = await GA();
        return kk().whenSet()
      },
      warn: oC
    });
    async function qA(kk, Rk) {
      let rk = !1;
      await nA({
        matchmake: async () => {
          const {
            guestJoinTarget: Yk,
            guestJoinWithPack: Qk
          } = await jk.e(163).then((() => jk(56290)));
          return rk ? Yk(kk, Rk, xC()) : (rk = !0, Qk(kk, Rk, (Rk => JC(kk, Rk)), xC))
        },
        onFailure: kk => {
          (0, Pr.showJoinFailure)(kk, zc)
        },
        rejoin: mA,
        invalidateTrafficCode: hA
      })
    }
    async function nA(kk) {
      var Rk;
      let {
        matchmake: jk,
        onFailure: Yk,
        rejoin: Qk,
        invalidateTrafficCode: wk,
        pageReady: Tk,
        signal: ck
      } = kk;
      const yk = () => !0 === (null === ck || void 0 === ck ? void 0 : ck.aborted);
      let Uk;
      null === (Rk = AA) || void 0 === Rk || Rk.cancel();
      const Ak = Gw.b.rejoinHold();
      Jy = null, TE(), (0, RY.d)();
      const Ck = (0, Or.hb)("wasm", XE);
      let Ek = !1,
        Gk = performance.now();
      try {
        if (!await xc) return {
          kind: "stopped"
        };
        if (yk()) return {
          kind: "ij"
        };
        LA().catch((() => {}));
        let kk = await jk();
        var Dk, bk;
        if (Gk = performance.now(), !yk()) tE(null !== (Dk = null === (bk = kk.target.session) || void 0 === bk ? void 0 : bk.gameNameWithVariation) && void 0 !== Dk ? Dk : null);
        const Rk = () => performance.now() - kk.matchedAt <= kk.freshMs,
          rk = aA(kk.target).catch((() => {}));
        if (Rk() && !yk() && (Uk = new uQ(kk.target, {
            signal: ck
          })), yk()) {
          if (UA) return {
            kind: "ij"
          }
        } else nE();
        const Yk = performance.now();
        let wk = () => {};
        yk() || (wk = function(kk, Rk) {
          fk(), kk || zk || null !== pk && "ok" !== pk || (zk = !0, (0, Lk.Q)("wasm_boot_wait", performance.now(), `${ak}:${Rk()}:${(0,Ik.n)()}`)), Zk++;
          let jk = !1;
          return () => {
            jk || (jk = !0, Zk--)
          }
        }(Hc, uR.n), null === ck || void 0 === ck || ck.addEventListener("abort", wk, {
          once: !0
        }));
        const Ak = await tc;
        if (wk(), null === ck || void 0 === ck || ck.removeEventListener("abort", wk), null === Ak) return {
          kind: "stopped"
        };
        var Bk;
        if (function(kk) {
            var Rk, jk;
            if (dk.e.markGameEngineConstructed(), Kk) return;
            Kk = !0;
            const rk = Math.max(kk, null !== (Rk = Sk) && void 0 !== Rk ? Rk : kk);
            (0, lk.j)("ready", Math.max(0, (null !== (jk = qk) && void 0 !== jk ? jk : rk) - rk) / 1e3)
          }(Yk), yk() || (null !== qk && null !== nk ? (0, Lk.Q)("wasm_core_ready", nk) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), kk.target.session && sc(kk.target.session.gameNameWithVariation)), await rk, !Rk() && !yk()) null === (Bk = Uk) || void 0 === Bk || Bk.rematched(), kk = await jk(), Gk = performance.now();
        if (yk()) return {
          kind: "ij"
        };
        const Ck = await async function(kk) {
          var Rk, jk, rk;
          let {
            signal: Yk,
            rejoin: Qk = null,
            early: wk,
            pageReady: Tk
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Yk && void 0 !== Yk && Yk.aborted) throw new DOMException("the join was left", "AbortError");
          const ck = (yk = Oy, Uk = performance.now(), null !== yk && Uk - yk < ZQ);
          var yk, Uk;
          Oy = null;
          const Ak = new AbortController,
            Ck = null !== (Rk = null === (jk = kk.session) || void 0 === jk ? void 0 : jk.gameNameWithVariation) && void 0 !== Rk ? Rk : null;
          tE(Ck), HA({
            controller: Ak,
            game: Ck
          }), My = null, null === (rk = rU) || void 0 === rk || rk.abort(), rU = null, QU = !1, wU = null, TU.clear();
          const Ek = () => {
            (0, Uj.m)(Ak, (0, Uj.f)(Yk))
          };
          null === Yk || void 0 === Yk || Yk.addEventListener("abort", Ek, {
            once: !0
          }), nE();
          try {
            var Gk, Dk, bk, Bk, Ik, dk, lk;
            const Rk = await tc;
            if (null === Rk || Rk.isStopped || wA) throw new Error("no core is running to join a game with");
            if (Rk.warmBeforeJoin((0, XQ.c)(null !== (Gk = null === (Dk = kk.session) || void 0 === Dk ? void 0 : Dk.gameNameWithVariation) && void 0 !== Gk ? Gk : null), lr.p.Play), kk.session && null !== Ty) {
              const Rk = await zA(Ty.join(kk.session.gameNameWithVariation), Ak.signal);
              if ((0, JY.s)("webgpuloss")) {
                const jk = kk.session.gameNameWithVariation,
                  rk = Ty.couldntRunInJoinedGame();
                (0, LT.e)((kk => kk.noteWasmJoin(jk, Rk, rk)))
              }
              if (null !== Rk) throw new dR.e(Rk)
            } else null !== Ty && await zA(Ty.joinWithoutGame(), Ak.signal);
            const [, , , {
              joinRoom: jk
            }] = await zA((0, Qj.e)(Promise.all([(0, kR.j)(Rk), aA(kk), null === Tk || void 0 === Tk ? void 0 : Tk(), LA(), yy()]), Ak.signal), Ak.signal), rk = kk.session, Yk = rk ? {
              ...WA,
              attachSocket: Rk => {
                const jk = YC(Rk, kk.endpoint);
                var Yk;
                null !== jk && (fy = {
                  conn: jk,
                  info: rk
                }, null === (Yk = iy) || void 0 === Yk || Yk(rk.playerDbId));
                return jk
              }
            } : WA, yk = (0, Qj.f)(Ak.signal), Uk = {
              ...Yk,
              attachSocket: kk => (yk(), Yk.attachSocket(kk))
            }, Ck = await jk(Uk, kk, {
              signal: Ak.signal,
              early: wk
            }).finally(yk).catch((kk => {
              throw function(kk) {
                if (!(kk instanceof AR.c)) return kk;
                if ("roomError" === kk.stage && null !== wU) return KA(new AR.c(kk.message, kk.stage, kk.code, wU), kk);
                const Rk = "closed" === kk.stage && null !== kU ? TU.get(kU.conn) : void 0;
                return void 0 === Rk ? kk : KA(new AR.c(kk.message, kk.stage, Rk.code, null, kk.socketOpened), kk)
              }(kk)
            }));
            if (xy !== Ak) throw Ck.leave(), new DOMException("the join was left", "AbortError");
            JA(Ck), (0, bw.e)().join(), null === (bk = uc) || void 0 === bk || bk.newGame();
            const Ek = function(kk, Rk) {
              var jk, rk;
              const {
                session: Yk
              } = kk, Qk = void 0 === Yk ? kk.joinOptions.lobbyName : Yk.lobbyName;
              return {
                endpoint: kk.endpoint,
                game: null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk.gameNameWithVariation) && void 0 !== jk ? jk : kk.roomName,
                lobby: String(null !== Qk && void 0 !== Qk ? Qk : null),
                sessionId: Rk,
                postCookies: null !== (rk = kk.postCookies) && void 0 !== rk ? rk : null
              }
            }(kk, Ck.seat.sessionId);
            Xy.set(Ck, Ek), iQ(Ek);
            const Sk = performance.now(),
              qk = {
                conn: Ck.conn,
                rejoin: Qk,
                game: null !== (Bk = null === (Ik = kk.session) || void 0 === Ik ? void 0 : Ik.gameNameWithVariation) && void 0 !== Bk ? Bk : "",
                joinedAt: Sk,
                rejoinedAt: ck ? Sk : null,
                overflow: null
              };
            Vy = qk,
              function(kk, Rk) {
                CC();
                const jk = {
                  endpoint: Rk,
                  roomId: kk.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Jr({
                    reconnect: (kk, Rk, rk) => async function(kk, Rk, jk, rk) {
                      const {
                        roomId: Yk,
                        roomToken: Qk
                      } = GC(kk, Rk), wk = qc;
                      if (null === wk || wk.isStopped || wA) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Tk
                      } = await zA(LA(), jk), ck = {
                        ...WA,
                        attachSocket: Rk => sy !== kk || 0 === kk.heldConn ? (Rk.close(), null) : YC(Rk, kk.endpoint, !0)
                      };
                      return Tk(ck, kk.endpoint, Yk, Qk, {
                        signal: jk,
                        onAttached: rk
                      })
                    }(jk, kk, Rk, rk),
                    releaseSeat: kk => {
                      !async function(kk, Rk) {
                        const {
                          roomId: jk,
                          roomToken: rk
                        } = GC(kk, Rk);
                        try {
                          const {
                            leaveHeldSeat: Rk
                          } = await LA();
                          await Rk(kk.endpoint, jk, rk)
                        } catch (Yk) {
                          console.warn(`${eT} the held seat of a game left while it reconnected couldn't be released`, Yk)
                        }
                      }(jk, kk)
                    },
                    isLive: () => sy === jk && null !== Vy && !wA,
                    Nx: kk => {
                      Wy = kk, AC()
                    },
                    onReconnected: kk => {
                      ! function(kk) {
                        const Rk = ty;
                        if (null !== Rk && Rk !== kk) {
                          const jk = Xy.get(Rk);
                          void 0 !== jk && Xy.set(kk, jk), uU === Rk && (uU = kk),
                            function(kk, Rk) {
                              fj === kk && (fj = Rk)
                            }(Rk, kk), Rk.detach()
                        }
                        JA(kk)
                      }(kk)
                    },
                    onGaveUp: (kk, Rk) => {
                      ! function(kk, Rk, jk) {
                        var rk, Yk;
                        console.warn(`${eT} gave up reconnecting (${jk.reason}, ${jk.attempts} attempts)`, jk.lastError), (0, Pr.reportReconnectGaveUp)(jk, zc);
                        const Qk = null !== (rk = null === (Yk = Vy) || void 0 === Yk ? void 0 : Yk.rejoin) && void 0 !== rk ? rk : null;
                        EC(kk, "gaveUp"), vA();
                        const wk = {
                          code: kk.dropCode,
                          name: null,
                          reason: Tc,
                          canReconnect: !Rk,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        eA(wk, Rk ? null : Qk, !1, {
                          reasonKey: cc,
                          canPlayAgain: Rk
                        })
                      }(jk, kk, Rk)
                    }
                  })
                };
                sy = jk, null !== uy && uy.conn === kk.conn && jk.resume.onInitialInfo(uy)
              }(Ck, kk.endpoint), performance.mark(fw.c), null === (dk = KU) || void 0 === dk || dk.joined(), null === (lk = aU) || void 0 === lk || lk.joined(), (0, Lk.Q)("wasm_joined", Sk), fU.reach("joined", Sk), Rk.warmBeforeJoin(new Uint32Array, lr.p.Joined), setTimeout((() => {
                ty === Ck && (0, Lk.p)()
              }), 0), lA(), console.info(`${eT} joined ${kk.roomName} as ${Ck.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const nk = My;
            My = null, null !== nk && VA(qk, nk.mask, nk.frames);
            const Kk = TU.get(Ck.conn);
            return TU.clear(), void 0 !== Kk && (JA(null), gA(Ck.conn, Kk.code, Kk.reason)), Ck
          } finally {
            var Sk;
            null === Yk || void 0 === Yk || Yk.removeEventListener("abort", Ek), xy === Ak && xA(ty, null), (null === (Sk = kU) || void 0 === Sk ? void 0 : Sk.join) === Ak && (kU = null)
          }
        }(kk.target, {
          signal: ck,
          rejoin: Qk(kk.target),
          early: Uk,
          pageReady: Tk
        });
        return Ek = !0, {
          kind: "joined",
          game: Ck
        }
      } catch (Hk) {
        if (Hk instanceof DOMException && "AbortError" === Hk.name || yk()) return {
          kind: "ij"
        };
        if (wA) return {
          kind: "stopped"
        };
        if (QU && (QU = !1, await wk().catch((kk => {
            console.warn(`${eT} the cached traffic code could not be dropped`, kk)
          }))), !UA && null === await tc) return {
          kind: "stopped"
        };
        if (Hk instanceof dR.e) return Yk(Hk, performance.now() - Gk), {
          kind: "failed",
          error: Hk,
          reloading: !1
        };
        const kk = Hk instanceof AR.c && Hk.code === rk.c.outdatedVersion.code,
          Rk = () => null === ty,
          jk = await hE({
            site: Pr.JOIN_SITE,
            error: Hk,
            outdated: kk
          }, (() => {
            Yk(Hk, performance.now() - Gk)
          }), {
            stillWanted: Rk
          });
        return {
          kind: "failed",
          error: Hk,
          reloading: jk
        }
      } finally {
        var Fk;
        Ek || Ck.end(), Gw.b.releaseHold(Ak);
        const kk = null === (Fk = Uk) || void 0 === Fk ? void 0 : Fk.release();
        kk && (0, Pr.reportUnusedSeat)(kk, zc)
      }
    }

    function KA(kk, Rk) {
      return kk.stack = Rk.stack, kk
    }

    function aA(kk) {
      return kk.session ? Vc.forJoin(kk.session.gameNameWithVariation) : Promise.resolve()
    }

    function pA(kk, Rk) {
      Vc.ahead(kk, Rk)
    }

    function zA(kk, Rk) {
      return (0, Uj.t)(Rk), new Promise(((jk, rk) => {
        const Yk = () => {
          rk((0, Uj.f)(Rk))
        };
        Rk.addEventListener("abort", Yk, {
          once: !0
        }), kk.then((kk => {
          Rk.removeEventListener("abort", Yk), jk(kk)
        }), (kk => {
          Rk.removeEventListener("abort", Yk), rk(kk)
        }))
      }))
    }

    function FA() {
      HA(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function HA(kk) {
      var Rk, jk, rk;
      let Yk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Qk;
      (RE(null === kk ? "left" : "replaced"), null === kk && fU.done(), null === (Rk = aU) || void 0 === Rk || Rk.left(), function() {
        const kk = sy;
        null !== kk && EC(kk, "left")
      }(), null === Nc || Nc.left) || (Nc.left = !0, null === (Qk = (0, kR.i)()) || void 0 === Qk || Qk.socketLeft(), (0, Ek.s)({
        websocketUrl: null
      }));
      xy && (0, Uj.m)(xy, new DOMException("the join was left", "AbortError")), vA(null !== kk), null === (jk = Ty) || void 0 === jk || jk.leave();
      const wk = ty;
      null !== kk && Gw.b.setGame(kk.game), xA(null, null !== (rk = null === kk || void 0 === kk ? void 0 : kk.controller) && void 0 !== rk ? rk : null), (0, bw.e)().leave(Yk), null === wk || void 0 === wk || wk.leave(), null === kk && (tA = !0, XA()), NA(0), (0, rj.c)()
    }

    function ZA() {
      return null !== qc && 0 !== (qc.headerWord(Qr.K.LoadSteps) & Qr.U.PlayerBound) && DE() && !WU.isShown()
    }

    function oA() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Rk = performance.now();
      return (0, pr.l)(kk, Rk - RU, Rk - jU)
    }
    let tA = !1;

    function XA() {
      const kk = qc;
      !tA || Sy || RA || (tA = !1, wA || null === kk || kk.isStopped || kk.releaseLeftGame())
    }

    function xA(kk, Rk) {
      null !== Rk && Rk !== xy && (gU = document.hidden), null === kk ? eU.end() : null === ty && eU.join(ZA);
      const jk = kk !== ty;
      if (ty = kk, xy = Rk, PU.joined(kk), jk && null !== SU) try {
        SU.joinChanged()
      } catch (rk) {
        sC(rk)
      }
      null === ty && null === xy || (tA = !1), null === ty && null === xy && Gw.b.setGame(void 0)
    }

    function JA(kk) {
      xA(kk, xy)
    }

    function NA(kk) {
      const Rk = qc;
      return null !== Lc && !wA && null !== Rk && !Rk.isStopped && (!!Lc(AR.f, 0, (0, AR.z)(kk)) && (ay = !0, 0 === kk || Sy || WC(Rk, !1, "all"), !0))
    }

    function vA() {
      var kk, Rk;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Or.i)();
      const jk = null !== (kk = null === (Rk = Vy) || void 0 === Rk ? void 0 : Rk.overflow) && void 0 !== kk ? kk : null;
      Vy = null, null !== jk && (0, Pr.reportEventOverflow)(jk, zc)
    }

    function fA() {
      null !== ty || null !== xy ? FA(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : QC()
    }

    function iA(kk, Rk) {
      console.warn(`${eT} the event buffer refused records in ${Rk} frames (categories ${kk})`), wA || (null !== Vy ? VA(Vy, kk, Rk) : null !== xy && function(kk, Rk, jk) {
        var rk;
        const Yk = function(kk, Rk) {
          return null === kk ? "drop" : kk.activated ? "keep" : 0 !== (Rk & Qr.w.NetSession) ? "fail" : "drop"
        }((null === (rk = kU) || void 0 === rk ? void 0 : rk.join) === kk ? kU : null, Rk);
        "keep" === Yk ? My = {
          mask: Rk,
          frames: jk
        } : "fail" === Yk && (0, Uj.m)(kk, new Error("the join's net session was lost to an event overflow"))
      }(xy, kk, Rk))
    }

    function VA(kk, Rk, jk) {
      const rk = kk.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      rk.frames += jk, rk.acks++, rk.mask |= Rk;
      const Yk = function(kk, Rk, jk) {
        if (0 === (kk & Qr.w.NetSession)) return "none";
        const rk = null !== Rk.rejoinedAt && jk - Rk.rejoinedAt < oQ;
        return null === Rk.rejoin || rk ? "fail" : "rejoin"
      }(Rk, kk, performance.now());
      "none" !== Yk && queueMicrotask((() => {
        if (Vy !== kk) return;
        const Rk = "rejoin" === Yk && oA();
        rk.outcome = Rk ? "rejoined" : "failed", eA(function(kk, Rk) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: kk,
            automaticallyReconnect: Rk,
            requiresRefresh: !1
          }
        }(null !== kk.rejoin, Rk), kk.rejoin, Rk), FA(), Rk && (Oy = performance.now())
      }))
    }

    function sA() {
      kA && function(kk, Rk) {
        let {
          mesh: jk,
          worldgen: rk,
          modelPool: Yk
        } = kk;
        "landingPage" === Rk ? (null === jk || void 0 === jk || jk.stopWorkers(), null === rk || void 0 === rk || rk.stopWorker(), null === Yk || void 0 === Yk || Yk.stopWorkers()) : ((0, SR.j)(Rk) || "inGame" === Rk) && (null === jk || void 0 === jk || jk.restartWorkers(), null === Yk || void 0 === Yk || Yk.startWorkers())
      }({
        mesh: uc,
        worldgen: fc,
        modelPool: ky
      }, SR.c.get("gameState"))
    }

    function uA(kk) {
      RA = kk, jA && PA(jA, kk), XA()
    }

    function PA(kk, Rk) {
      kk.style.visibility = Rk ? "visible" : "hidden"
    }

    function mA(kk) {
      var Rk;
      const jk = kk.roomName,
        rk = null !== (Rk = kk.joinOptions.lobbyName) && void 0 !== Rk ? Rk : null;
      return () => {
        qA(jk, rk)
      }
    }

    function hA() {
      return jk.e(163).then((() => jk(56290))).then((kk => {
        let {
          invalidateGuestTrafficCode: Rk
        } = kk;
        return Rk()
      })).catch((kk => {
        console.warn(`${eT} the cached traffic code could not be dropped`, kk)
      }))
    }

    function gA(kk, Rk, jk) {
      var Yk, Qk, wk;
      let Tk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (wA) return;
      if ((null === (Yk = Vy) || void 0 === Yk ? void 0 : Yk.conn) !== kk) return void(null !== xy && TU.set(kk, {
        code: Rk,
        reason: jk
      }));
      RE("lost");
      const ck = (null === (Qk = uU) || void 0 === Qk ? void 0 : Qk.conn) !== kk,
        {
          rejoin: yk,
          game: Uk,
          joinedAt: Ak
        } = Vy;
      vA(), CC();
      const Ck = (0, yR.f)(Rk, (0, xQ.g)(kk));
      if (console.info(`${eT} the game's connection closed with code ${Rk} (${null!==(wk=Ck.name)&&void 0!==wk?wk:"unrecognised"})`), Rk === rk.c.gameOrPluginKick.code || Tk || (0, Pr.reportDisconnect)(Ck, zc, {
          closeReason: jk,
          sinceJoinedMs: performance.now() - Ak,
          game: Uk
        }), Ck.requiresRefresh) {
        const kk = "outdatedVersion" === Ck.name,
          jk = new Error(`the game's connection closed with code ${Rk}`),
          rk = () => null === Vy && null === xy;
        return void hE({
          site: Pr.JOIN_SITE,
          error: jk,
          outdated: kk
        }, (() => {
          rk() && eA(Ck, null, !1)
        }), {
          stillWanted: rk
        })
      }
      const Ek = Ck.canReconnect ? yk : null,
        Gk = null !== Ek && (Ck.automaticallyReconnect || ck && gU && "inactivity" === Ck.name) && oA(Rk);
      eA(Ck, Ek, Gk)
    }

    function eA(kk, Rk, jk) {
      var Yk;
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (QA) return;
      Gw.b.unwantedLeave(jk && null !== Rk && 0 === YU.size), null === (Yk = rU) || void 0 === Yk || Yk.abort();
      const wk = new AbortController;
      rU = wk;
      const Tk = null === Rk ? null : () => {
        wk.signal.aborted || (wk.abort(), Rk())
      };
      if (jk && null !== Tk) {
        const Rk = kk.code === rk.c.roomOutOfMemory.code;
        RU = performance.now(), Rk && (jU = RU);
        const jk = new sj.d(pr.e, (() => {
          RU = performance.now(), Rk && (jU = RU), Tk()
        }));
        wk.signal.addEventListener("abort", (() => {
          jk.stop()
        }))
      }
      const ck = {
        code: kk.code,
        name: kk.name,
        reason: kk.reason,
        reasonKey: Qk.reasonKey,
        reconnect: Tk,
        reconnecting: jk,
        requiresRefresh: kk.requiresRefresh,
        canPlayAgain: Qk.canPlayAgain
      };
      if (YU.size > 0)
        for (const rk of [...YU]) try {
          rk(ck)
        } catch (yk) {
          console.error(`${eT} an unwanted-leave listener threw`, yk)
        } else NR((0, tR.k)(kk, null !== Tk, jk), wk.signal).then((Rk => {
          Rk && (null !== Tk ? Tk() : kk.requiresRefresh && (0, lR.m)())
        }))
    }
    const WA = {
      attachSocket: kk => YC(kk),
      onConnection: kk => (cU.add(kk), () => {
        cU.delete(kk)
      }),
      sendRaw: (kk, Rk) => {
        const jk = Nc;
        return null !== jk && jk.conn === kk && IE(jk, Rk)
      },
      leaveRoom: NA,
      closeSocket: kk => {
        var Rk;
        (null === (Rk = Nc) || void 0 === Rk ? void 0 : Rk.conn) === kk && QC()
      },
      flushNet: wC
    };

    function OA(kk) {
      var Rk;
      let {
        aux: jk,
        payload: rk
      } = kk;
      null === (Rk = qc) || void 0 === Rk || Rk.queueOptions(jk, rk)
    }

    function MA(kk, Rk) {
      OA(function(kk, Rk) {
        return Nw = kk ? {
          preventMovement: Rk
        } : null, kk ? vw(Rk) : {
          aux: Yr.ec.AdEnd,
          payload: Jw
        }
      }(kk, Rk))
    }

    function kC(kk) {
      var Rk;
      Hy = kk, null === (Rk = qc) || void 0 === Rk || Rk.setUiPrefs(kk)
    }

    function RC(kk, Rk) {
      pc.setMaster(kk, Rk)
    }

    function jC(kk) {
      var Rk;
      Zy = kk, null === (Rk = qc) || void 0 === Rk || Rk.setEnvPrefs(kk)
    }

    function rC(kk) {
      var Rk;
      oy = kk, null === (Rk = qc) || void 0 === Rk || Rk.setLookPrefs(kk)
    }

    function YC(kk) {
      var Rk;
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(kk.url).origin,
        rk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (kk.readyState === WebSocket.CLOSING || kk.readyState === WebSocket.CLOSED) return console.warn(`${eT} a closing or closed socket can't be attached`), null;
      const Yk = qc;
      if (!Yk || Yk.isStopped) return console.warn(`${eT} no core is running to attach a socket to`), kk.close(), null;
      if (null === (0, kR.i)()) return console.warn(`${eT} the game has not started to attach a socket to`), kk.close(), null;
      if (Gy > Yr.p) return console.warn(`${eT} this core has attached all the sockets it can; reload to play on`), kk.close(), null;
      if (ay && !Sy && (WC(Yk, !1, "all"), Yk.isStopped || wA)) return kk.close(), null;
      QC();
      const Qk = Gy++;
      if (!BC(Yk, "open", Qk, rk ? Yr.ac.Resume : 0)) return kk.close(), null;
      rk || jj.c.reset(), kU = null === xy ? null : {
        join: xy,
        conn: Qk,
        activated: !1
      }, kk.binaryType = "arraybuffer";
      const wk = new Nr((() => {
          ! function(kk, Rk) {
            if (Nc !== Rk || kk.isStopped || null === yC(Rk, Qc)) return;
            Rk.detach(), Nc = null, cC(kk, Rk, Qc, "", !0), Rk.ws.close()
          }(Yk, Tk)
        })),
        Tk = {
          ws: kk,
          conn: Qk,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: rk,
          token: null,
          detach: () => {
            wk.dispose(), kk.removeEventListener("message", ck), kk.removeEventListener("open", yk), kk.removeEventListener("close", Uk)
          }
        },
        ck = kk => {
          if (kk.data instanceof ArrayBuffer) {
            var Rk;
            const jk = new Uint8Array(kk.data);
            wk.heard(), Tk.token = null !== (Rk = (0, vr.d)(jk)) && void 0 !== Rk ? Rk : Tk.token,
              function(kk, Rk, jk) {
                vE(kk, (() => {
                  kk.rings.net.writeFrame(Rk, jk) || kk.crash(lr.x, `a socket frame of ${jk.byteLength} bytes did not fit the net-in ring`)
                }));
                const rk = kk.rings.net.cursor >= Yc;
                !uE() && (rk || kk.netWrittenSinceFrame >= rc) && WC(kk, !1, document.hidden ? "all" : "budget");
                mE(kk)
              }(Yk, Qk, jk)
          }
        },
        yk = () => {
          rk || (0, Lk.Q)("wasm_socket_open", performance.now());
          for (const Rk of Tk.pending.splice(0)) kk.send(Rk);
          Tk.pendingBytes = 0
        },
        Uk = kk => {
          if (Nc === Tk && Yk.rings.net.cursor > 0 && WC(Yk, !1, "all"), Nc === Tk) {
            if (Tk.detach(), Nc = null, cC(Yk, Tk, kk.code, kk.reason) || TC(Yk, Tk)) return;
            BC(Yk, "close", Qk), UC(Qk, Tk.left), gA(Qk, kk.code, kk.reason)
          }
        };
      return kk.addEventListener("message", ck), kk.addEventListener("open", yk), kk.addEventListener("close", Uk), Nc = Tk, null === (Rk = (0, kR.i)()) || void 0 === Rk || Rk.socketAttached(Qk), (0, Ek.s)({
        websocketUrl: jk
      }), Qk
    }

    function QC() {
      const kk = Nc;
      if (!kk) return;
      const Rk = qc,
        jk = kk.resume;
      jk && (wC(), Nc !== kk) || (Nc = null, kk.detach(), kk.ws.close(), null !== Rk && (TC(Rk, kk) || jk && cC(Rk, kk, wc)) || (null !== Rk && BC(Rk, "close", kk.conn), UC(kk.conn, kk.left)))
    }

    function wC() {
      const kk = qc;
      null !== kk && !kk.isStopped && !wA && !Sy && kk.rings.net.cursor > 0 && WC(kk, !1, "all")
    }

    function TC(kk, Rk) {
      var jk;
      if (!Rk.resume) return !1;
      const rk = sy;
      return null !== rk && null !== Rk.token && "" !== Rk.token && (rk.pendingHold = {
        conn: Rk.conn,
        token: `${rk.roomId}:${Rk.token}`
      }), BC(kk, "close", Rk.conn), null === (jk = (0, kR.i)()) || void 0 === jk || jk.socketDetached(Rk.conn), !0
    }

    function cC(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Qk = yC(Rk, jk);
      if (null === Qk) return !1;
      const {
        held: wk,
        token: Tk,
        game: ck,
        joinedAt: yk
      } = Qk;
      if (!BC(kk, "close", Rk.conn, Yr.u.Held)) return !0;
      console.warn(`${eT} the game's connection ${Yk?"went silent":`dropped with code ${jk}`}, holding it`);
      const Uk = {
        closeReason: rk,
        sinceJoinedMs: performance.now() - yk,
        game: ck
      };
      return (0, Pr.reportDisconnect)((0, yR.f)(jk), zc, Uk, Yk ? "silent" : void 0), wk.heldConn = Rk.conn, wk.dropCode = jk, wk.pendingHold = {
        conn: Rk.conn,
        token: `${wk.roomId}:${Tk}`
      }, Sy || WC(kk, !1, "all"), !0
    }

    function yC(kk, Rk) {
      const jk = sy,
        Yk = Vy,
        Qk = kk.token;
      return null === jk || null === Yk || wA || kk.left || Yk.conn !== kk.conn || null === Qk || "" === Qk ? null : (0, rk.g)(Rk) && jk.resume.canHoldSeat() ? {
        held: jk,
        token: Qk,
        game: Yk.game,
        joinedAt: Yk.joinedAt
      } : null
    }

    function UC(kk, Rk) {
      var jk;
      null === (jk = (0, kR.i)()) || void 0 === jk || jk.closeGame(kk), (0, xw.c)().close(kk), Rk || (0, Ek.s)({
        websocketUrl: null
      })
    }

    function AC() {
      const kk = Wy;
      if (null === kk) return;
      const Rk = (0, kR.i)();
      wA || null === Rk || Rk.Nx(kk) ? Wy = null : performance.now() - py.pause >= Uc && (py.pause = performance.now(), console.warn(`${eT} the cmd ring had no room for SetPaused(${kk}): written before the next frame`))
    }

    function CC() {
      const kk = sy;
      sy = null, null === kk || void 0 === kk || kk.resume.dispose()
    }

    function EC(kk, Rk) {
      var jk, rk;
      const {
        heldConn: Yk
      } = kk, Qk = kk.resume.resumingConn;
      kk.heldConn = 0, kk.pendingHold = null, sy === kk && (sy = null), "left" === Rk ? kk.resume.leave() : kk.resume.dispose(), 0 === ey || (null === (jk = Nc) || void 0 === jk ? void 0 : jk.conn) !== ey || "left" === Rk && (null === (rk = ty) || void 0 === rk ? void 0 : rk.conn) === ey || bC(ey), "gaveUp" === Rk && 0 !== Qk && bC(Qk), 0 !== Yk && "refused" !== Rk && (console.info(`${eT} the game held through its drop ${"left"===Rk?"was left":"is given up"}`), null === qc || qc.isStopped || BC(qc, "close", Yk), UC(Yk, !1))
    }

    function GC(kk, Rk) {
      const jk = Rk.indexOf(":");
      return {
        roomId: jk < 0 ? kk.roomId : Rk.slice(0, jk),
        roomToken: Rk.slice(jk + 1)
      }
    }

    function LC(kk) {
      (0, Bk.logClientMeasurement)("join_preload", kk, {
        client: "wasm"
      })
    }

    function DC(kk) {
      var Rk;
      uy = kk;
      const jk = kk.replayOffer && gy !== kk.conn;
      hy = jk ? kk.conn : 0, Py = jk || my.has(kk.conn) ? 0 : kk.conn, ik.admitted(), kk.conn === ey && (ey = 0);
      const rk = sy;
      null !== rk && (null === (Rk = Vy) || void 0 === Rk ? void 0 : Rk.conn) === kk.conn && rk.resume.onInitialInfo(kk)
    }

    function bC(kk) {
      var Rk;
      const jk = Nc;
      (null === jk || void 0 === jk ? void 0 : jk.conn) === kk && (jk.left = !0, null === (Rk = (0, kR.i)()) || void 0 === Rk || Rk.socketLeft(), (0, Ek.s)({
        websocketUrl: null
      }), NA(kk) ? setTimeout((() => {
        Nc === jk && QC()
      }), AR.d) : QC())
    }

    function BC(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Yk = !1;
      return vE(kk, (() => {
        const {
          net: Qk
        } = kk.rings;
        Yk = "open" === Rk ? Qk.writeOpen(jk, rk) : Qk.writeClose(jk, rk), Yk || kk.crash(lr.x, `a socket ${Rk} did not fit the net-in ring`)
      })), Yk
    }

    function IC(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Yk = "noContext" === Rk ? "noContext" : "blockedAfterLoss" === Rk ? "graphicsLost" : kk;
      (0, Pr.showUnsupported)(Yk, "unsupported", jk, {
        ...rk,
        decline: Rk
      })
    }
    const dC = 1500;

    function lC(kk) {
      return (0, Br.H)(kk) && (0, Br.K)(kk)
    }
    const SC = "wasmNoContextWaited";

    function qC(kk, Rk) {
      const jk = (0, Br.K)(kk),
        rk = jk ? (0, Br.Jb)() : "",
        Yk = Rk || (0, Br.zb)(rk) ? "blockedAfterLoss" : jk ? "noContext" : "unsupported",
        Qk = `No WebGPU or WebGL2, and WebGL1 lacks ${kk.missing.join(", ")}`;
      return {
        decline: Yk,
        detail: "" === rk ? Qk : `${Qk}; ${rk}`,
        details: {
          missing: kk.missing.join(",")
        },
        retries: "unsupported" !== Yk && kA
      }
    }
    const nC = "; again after a reload";

    function KC() {
      try {
        lE()
      } catch (kk) {
        console.warn(`${eT} stopping before the reload threw`, kk)
      }
    }

    function aC(kk) {
      console.warn(`${eT} ${kk}: reloading once more onto the wasm client`), (0, Hw.y)(), (0, Pr.flushCrashReports)(lR.e).then(lR.m, lR.m)
    }

    function pC() {
      return kA && "address" !== MR.r.reason
    }

    function zC(kk, Rk, jk, rk) {
      return GU(kk, Rk, jk, rk)
    }

    function FC() {
      null === bU || null === qc || qc.isStopped || wA || null !== jy || null === Lc || (jy = bU(Lc, oC, tC().follow))
    }

    function HC() {
      var kk, Rk, jk;
      return null !== (kk = null === (Rk = Kc) || void 0 === Rk || null === (jk = Rk.textures) || void 0 === jk ? void 0 : jk.files()) && void 0 !== kk ? kk : null
    }

    function ZC(kk) {
      tC().follow((Rk => {
        null !== Rk && Promise.all([Promise.all([jk.e(308), jk.e(65)]).then((() => jk(56345))), (0, Hw.V)()]).then((kk => {
          let [{
            followPagePackFiles: jk
          }, rk] = kk;
          const Yk = null === rk || (0, Br.H)(rk) ? "webgl" : rk.backend;
          jk(Rk, Ew.i, Yk, (kk => {
            Ew.i.setPageFiles(kk)
          }), oC)
        }), (Rk => {
          console.warn(`${eT} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Rk), kk()
        }))
      }))
    }

    function oC(kk, Rk) {
      console.warn(`${eT} ${kk}`, Rk)
    }

    function tC() {
      return nc ??= new kT({
        load: kk => Promise.all([jk.e(308), jk.e(81)]).then((() => jk(56348))).then((Rk => {
          let {
            startPageTexturePackFeed: jk
          } = Rk;
          return jk(oC, kk)
        })),
        store: Pk.g,
        lA: kk => {
          tc.then((() => {
            (0, Pr.reportTexturePackFeedLoadFailure)(kk, zc)
          }))
        }
      }), nc
    }
    const XC = kk => tC().follow(kk);

    function xC() {
      return tC().loaded()
    }
    const JC = function(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Yk = 0;
        return async function(Qk, wk) {
          let Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const ck = ++Yk,
            yk = rk() + Rk,
            Uk = await
          function(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((rk => {
              const Yk = setTimeout((() => {
                rk(null), kk.then((kk => {
                  null !== kk && (kk.joinedWithout(), jk(kk))
                }))
              }), Rk);
              kk.then((kk => {
                clearTimeout(Yk), rk(kk)
              }))
            }))
          }(kk(Qk), Rk, (kk => {
            ck === Yk && Tk() && wk(kk, rk() + Rk).catch((kk => {
              jk("the texture pack step after the join failed", kk)
            }))
          }));
          return null === Uk ? null : wk(Uk, yk)
        }
      }((kk => (0, iR.j)(kk) ? tC().request() : tC().forJoin()), Mw.c, oC),
      NC = function(kk, Rk) {
        let jk = !1;
        return {
          setGamePackConfirm: kk => {
            jk = null !== kk, Rk(kk)
          },
          packStep: (Rk, rk, Yk) => kk(Rk, rk, (() => jk && Yk()))
        }
      }(JC, (kk => {
        tC().setGamePackConfirm(kk)
      }));

    function vC(kk) {
      NC.setGamePackConfirm(kk)
    }

    function fC() {
      if (wA || null !== SU || null === BU || null === lU) return;
      const {
        backend: kk,
        canvas: Rk,
        fallbackReason: jk,
        adapterVendor: rk
      } = lU, Yk = BU;
      BU = null;
      try {
        SU = Yk({
          backend: kk,
          canvas: Rk,
          fallbackReason: jk,
          adapterVendor: rk,
          joinedGame: () => wA ? null : ty,
          canSend: () => !wA && null !== ty && ty.conn === Py,
          inGame: VC,
          shaderPackReach: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = Ty) || void 0 === Rk ? void 0 : Rk.reachInJoinedGame()) && void 0 !== kk ? kk : null
          },
          shaderPackImpl: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = Ty) || void 0 === Rk ? void 0 : Rk.implInJoinedGame()) && void 0 !== kk ? kk : null
          },
          shaderPackSpotFrames: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = qc) || void 0 === Rk ? void 0 : Rk.shaderPackSpotFrames()) && void 0 !== kk ? kk : null
          },
          ZH: () => ry,
          msaa: () => dU > 1,
          writeCmd: (kk, Rk, jk) => null !== Lc && Lc(kk, Rk, jk),
          takeFailedMeshJobs: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = uc) || void 0 === Rk ? void 0 : Rk.takeFailedMeshJobs()) && void 0 !== kk ? kk : 0
          },
          readLoadCounts: kk => {
            var Rk, jk;
            return null !== (Rk = null === (jk = qc) || void 0 === jk ? void 0 : jk.readLoadCounts(kk)) && void 0 !== Rk && Rk
          },
          mainStalled: (kk, Rk, jk, rk) => {
            (0, Pr.reportMainStall)(kk, Rk, jk, rk, zc)
          },
          BX: kk => {
            var Rk, jk, rk;
            return null !== (Rk = null === (jk = CU) || void 0 === jk || null === (rk = jk.BX) || void 0 === rk ? void 0 : rk.call(jk, kk)) && void 0 !== Rk ? Rk : -1
          }
        })
      } catch (Qk) {
        console.error(`${eT} the frame telemetry didn't start`, Qk)
      }
    }

    function iC(kk, Rk) {
      try {
        var jk, rk, Yk;
        const Qk = yU && null !== (jk = null === (rk = qc) || void 0 === rk || null === (Yk = rk.lastHeader) || void 0 === Yk ? void 0 : Yk.renderPending) && void 0 !== jk ? jk : 0;
        (0, EQ.g)(Rk, kk, VC() && !(null !== Nw), Qk)
      } catch (Qk) {
        (0, EQ.x)(), console.error(`${eT} the quality steps stopped`, Qk)
      }
    }

    function VC() {
      return null !== ty && uU === ty && !wA
    }

    function sC(kk) {
      const Rk = SU;
      SU = null;
      try {
        null === Rk || void 0 === Rk || Rk.stop()
      } catch {}
      console.error(`${eT} the frame telemetry threw: it stops`, kk)
    }

    function uC(kk) {
      var Rk, jk, rk, Yk;
      if ((0, xw.c)().fire(kk), "message" === kk.type) {
        if (ny++, kk.TT === Yr.Lc.ERROR && null !== xy) {
          var Qk;
          const {
            text: Rk,
            dropsCache: jk
          } = (0, yR.l)((new TextDecoder).decode(kk.payload));
          QU ||= jk, (null === (Qk = kU) || void 0 === Qk ? void 0 : Qk.conn) === kk.conn && (wU = Rk)
        } else if (kk.TT === Qr.Bc.ResumeComplete) {
          var wk;
          gy = kk.conn, kk.conn === hy && (hy = 0, Py = my.has(kk.conn) ? 0 : kk.conn), null === (wk = sy) || void 0 === wk || wk.resume.onResumeComplete(kk.conn)
        }
        return
      }
      kk.phase === Yr.w.Left ? Ky = kk.conn : kk.phase === Yr.w.Activated && (null === (Rk = kU) || void 0 === Rk ? void 0 : Rk.conn) === kk.conn ? kU.activated = !0 : kk.phase === Yr.w.Resumed ? function(kk) {
        var Rk, jk;
        ey = kk;
        const rk = sy;
        if (null === rk || 0 === rk.heldConn || (null === (Rk = Nc) || void 0 === Rk ? void 0 : Rk.conn) !== kk || !Nc.resume || null === Vy) return;
        console.info(`${eT} the game resumed on conn ${kk}, waiting for its InitialInfo`);
        const Yk = rk.heldConn;
        rk.heldConn = 0, Nc.resume = !1, Vy.conn = kk, (null === (jk = fy) || void 0 === jk ? void 0 : jk.conn) === Yk && (fy = {
          conn: kk,
          info: fy.info
        }), jj.c.apply({
          shopInfo: null,
          _shopVersion: VR.d
        })
      }(kk.conn) : kk.phase === Yr.w.Held ? function(kk) {
        var Rk;
        const jk = sy,
          rk = null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.pendingHold) && void 0 !== Rk ? Rk : null;
        if (null !== jk && null !== rk && rk.conn === kk) return jk.pendingHold = null, jk.heldConn = kk, ey = 0, console.warn(`${eT} the core holds the game, reconnecting`), void jk.resume.onDropped(rk.token);
        if (kk === ey) {
          ey = 0;
          const Rk = qc;
          null === Rk || Rk.isStopped || (console.info(`${eT} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), BC(Rk, "close", kk))
        }
      }(kk.conn) : kk.phase === Yr.w.Closed && (null === (jk = sy) || void 0 === jk || null === (rk = jk.pendingHold) || void 0 === rk ? void 0 : rk.conn) === kk.conn && (sy.heldConn === kk.conn ? function(kk) {
        const Rk = kk.heldConn,
          jk = kk.dropCode;
        EC(kk, "refused"), console.info(`${eT} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          UC(Rk, !1), gA(Rk, jk, "", !0)
        }))
      }(sy) : sy.pendingHold = null), kk.phase !== Yr.w.Held && kk.phase !== Yr.w.Left && kk.phase !== Yr.w.Closed || (my.add(kk.conn), kk.conn === Py && (Py = 0));
      const Tk = Object.keys(Yr.w).find((Rk => Yr.w[Rk] === kk.phase)),
        ck = 0 === kk.code ? "" : ` (code ${kk.code})`;
      console.info(`${eT} conn ${kk.conn}: ${null!==Tk&&void 0!==Tk?Tk:kk.phase}${ck}, ${ny} raw messages so far`), (null === (Yk = ty) || void 0 === Yk ? void 0 : Yk.conn) !== kk.conn || kk.phase !== Yr.w.Left && kk.phase !== Yr.w.Closed || JA(null), vy !== kk.conn || kk.phase !== Yr.w.Left && kk.phase !== Yr.w.Closed || (vy = null, null === ty && null === xy && Gw.b.setGame(void 0));
      for (const Uk of [...cU]) try {
        Uk(kk.conn, kk.phase, kk.code)
      } catch (yk) {
        (0, wr.n)(yk, `${eT} a connection listener threw`)
      }
    }
    const PC = 9e4,
      mC = 1e3;

    function hC() {
      (0, Hw.y)(), MU.forget(), null === ty && null === xy || (0, wY.f)(), queueMicrotask((() => {
        KC(), (0, Pr.flushCrashReports)(lR.e).then(lR.m, lR.m)
      }))
    }

    function gC() {
      const kk = qc;
      null === kk || kk.isStopped || null === Nc || Sy || !kk.hasPendingCommands() || WC(kk, !1, "budget")
    }

    function eC(kk) {
      var Rk;
      const jk = ty;
      kk.persisted || null === jk || (null === (Rk = Nc) || void 0 === Rk ? void 0 : Rk.conn) !== jk.conn || Nc.left || jk.leave()
    }

    function WC(kk, Rk, rk) {
      let Yk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const wk = Sy;
      Sy = !0;
      try {
        const Tk = kk.rings.net.cursor >= Yc;
        Tk && "all" !== rk && !document.hidden && pE("backlog", `a shown tab's net-in is ${kk.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(kk, Rk, rk, Yk, Qk, wk) {
          var Tk, ck, yk, Uk, Ak;
          if (wA) return !1;
          const Ck = performance.now();
          if (vE(kk, MC), wA || kk.isStopped) return !1;
          bE() && Cy("modelsIn");
          AC(), Ly = performance.now();
          const Ek = Ly;
          Ky = null, ay = !1, (0, Mk.M)(), null === (Tk = Wc) || void 0 === Tk || Tk.beforeFrame(), aQ(Ly, kk), (0, Mk.E)(Ly, kE), ly = !0;
          const Gk = Rk && DE();
          null !== Fc && pj.c.beforeFrame(Fc, Ly);
          let Dk;
          try {
            Dk = kk.frame(Ly, Gk, rk)
          } finally {
            ly = !1
          }
          if (!Dk) return !1;
          const Bk = kk.lastFrameKind;
          null === (ck = nU) || void 0 === ck || ck.frame(kk, Bk, {
            enteredMs: Ck,
            coreStartMs: Ek,
            raf: Qk,
            nested: wk,
            skippedAnimationFrames: qy
          }), wk || (qy = 0);
          IU.observe(null !== (yk = null === (Uk = kk.lastHeader) || void 0 === Uk ? void 0 : Uk.chunksCancelled) && void 0 !== yk ? yk : 0);
          const Ik = (0, Sj.b)(Bk);
          (function(kk) {
            null !== lT && lT.afterFrame(performance.now(), kk)
          })(Ik), null === (Ak = KU) || void 0 === Ak || Ak.frame(kk, Ly), Rk && (hU = Ik);
          Ik && ((0, eR.c)(), (0, Dj.b)(Ly), vU.frame(Ly), eU.end());
          if (null !== SU) try {
            SU.frameRan(kk, Ly, performance.now(), Bk)
          } catch (lk) {
            sC(lk)
          }
          "drawn" === Bk && LE() && function() {
            for (const kk of [...pw]) kk()
          }();
          kk.forEachNetOut(BE);
          const dk = Nc;
          null !== Ky && (null === dk || void 0 === dk ? void 0 : dk.conn) === Ky && IE(dk, AR.i);
          GE(kk), PU.watching && function(kk) {
            const Rk = PU.frame(uU, kk.headerWord(Qr.K.LoadSteps));
            if (null === Rk) return;
            setTimeout((() => {
              ty === Rk && uU !== Rk && (0, Lk.x)()
            }), 0)
          }(kk);
          (function(kk) {
            const Rk = 0 !== (kk.headerWord(Qr.K.LoadSteps) & Qr.U.JoinPreload);
            Rk !== Ny && (Ny = Rk, (0, Pr.setCrashAdPreload)(Rk), (0, Or._)())
          })(kk), Rk && (! function(kk) {
            var Rk, rk, Yk, Qk, wk;
            if (null === ty || !DE()) return;
            const Tk = kk.headerWord(Qr.K.LoadSteps);
            null === NU || uU === ty && !NU.frame(Ly, 0 !== (Tk & Qr.V.TerrainDrawn)) || (NU = null);
            if (0 === (Tk & Qr.U.PlayerBound)) return;
            const ck = kk.lastHeader,
              yk = !yU || 0 === (null === ck || void 0 === ck ? void 0 : ck.renderPending);
            !ZU && yk && (ZU = !0, performance.mark(jc));
            if (uU === ty) return;
            const Uk = null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.firstView) && void 0 !== Rk ? Rk : Yr.S.NotYet;
            if (yU && Uk === Yr.S.NotYet) return void(0, CY.p)();
            if (HU && (!0 !== (null === (rk = (0, kR.i)()) || void 0 === rk ? void 0 : rk.isSessionLive) || !yk)) return;
            var Ak;
            uU = ty, eU.shown(), (0, bw.e)().view(), yU && null !== Vy && (0, XQ.d)(Vy.game, null !== (Ak = kk.firstViewTerrainCodes()) && void 0 !== Ak ? Ak : []);
            const Ck = ty;
            if (setTimeout((() => {
                if (ty === Ck) {
                  const kk = performance.now();
                  (0, CY.m)((() => {
                    ty === Ck && (0, Lk.t)(kk)
                  }))
                }
              }), 0), null === (Yk = Ty) || void 0 === Yk || Yk.playable(), function() {
                clearTimeout(Jc), Jc = setTimeout((() => {
                  VC() && VE((kk => {
                    let {
                      prefetchWorldgenWorker: Rk
                    } = kk;
                    Rk()
                  }))
                }), Ec)
              }(), ij(Ck, sE), HU) return;
            HU = !0, fU.done(), vU.shown(), performance.mark(fw.b), null === (Qk = KU) || void 0 === Qk || Qk.view(), GT((() => ky)), (0, JY.s)("render") && Promise.all([jk.e(110), jk.e(69)]).then((() => jk(7602))).then((kk => {
              let {
                renderDebugPlayable: Rk
              } = kk;
              Rk()
            }), (kk => {
              console.warn("The render debug topic didn't load", kk)
            }));
            const Ek = Math.round(performance.now()),
              Gk = kk.readViewQueuedPrograms();
            null !== Gk && (0, Lk.Q)("wasm_view_links", Ek, (0, bk.$b)(Gk));
            const Dk = null === JU || null === XU ? 0 : Math.max(0, XU - JU),
              Bk = null === JU ? null : Math.max(0, Ek - JU),
              Ik = yU ? kk.readFirstViewWait(Dk, null !== Bk && void 0 !== Bk ? Bk : 0) : null;
            null !== Ik && (0, Lk.N)(Ik);
            let dk = null;
            if (yU && Uk !== Yr.S.Drawn) {
              const Rk = Uk === Yr.S.HeldBackstop ? "held_draws" : "long",
                {
                  cause: jk
                } = AE(kk);
              if (console.warn(`${eT} playable at ${Ek} ms on the first view's ${Rk} backstop, ${jk}: it wasn't drawn whole in time`), dk = {
                  backstop: Rk,
                  cause: jk
                }, (0, Lk.Q)("wasm_view_backstop", Ek, `${Rk}:${jk}`), "long" === Rk) {
                var lk, Sk;
                const Rk = null !== (lk = null === (Sk = Vy) || void 0 === Sk ? void 0 : Sk.game) && void 0 !== lk ? lk : "";
                NU = new TY.b((() => {
                  const {
                    cause: jk,
                    census: rk
                  } = AE(kk);
                  (0, Pr.reportFirstViewNoTerrain)(Rk, jk, rk, zc), (0, OR.u)("noTerrain")
                }))
              }
            } else console.info(`${eT} playable at ${Ek} ms${yU?"":" (no renderer)"}`);
            null === (wk = nU) || void 0 === wk || wk.playable({
              at: Ek,
              sinceBoundMs: Bk,
              rendererBound: yU,
              shownBy: dk
            }), setTimeout(DU, 0), (0, Tj.d)().catch((kk => {
              console.error(`${eT} item sprites didn't load, so item particles show the missing texture`, kk)
            })), rw.e.warm()
          }(kk), Ik && null !== ty && 0 !== (kk.headerWord(Qr.K.LoadSteps) & Qr.V.MeshLanded) && (mU = ty), (0, Yw.j)(null !== ty && mU === ty && uU !== ty), (0, Yw.k)(null !== ty), (0, Yw.n)(null !== ty && uU === ty));
          (0, lr.W)(kk, {
            worldgen: fc,
            mesh: uc
          }),
          function(kk) {
            kk.forEachEvent(zQ);
            for (const Rk of pQ) try {
              (0, SQ.d)(Rk)
            } catch (lk) {
              if ((0, wr.j)(lk)) {
                kk.crashOn(lr.m, lk);
                break
              }
              console.error(`${nQ} an input action listener threw`, lk)
            }
            pQ.length = 0
          }(kk), Yk && (0, lj.b)();
          return !kk.isStopped
        }(kk, Rk, "all" === rk || Tk, Yk, "animationFrame" === Qk && !wk, wk)
      } finally {
        Sy = wk, wk || (by = performance.now(), XA())
      }
    }

    function OC(kk) {
      console.error(`${eT} a frame-start listener threw`, kk)
    }

    function MC() {
      var kk, Rk, jk, rk;
      null === (kk = Mc) || void 0 === kk || kk.drain(Lc, Dc), null === (Rk = Yy) || void 0 === Rk || Rk.drain(Lc), null === (jk = Qy) || void 0 === jk || jk.drain(performance.now()), LU(Lc), null === (rk = jy) || void 0 === rk || rk.drain()
    }

    function kE(kk) {
      console.error(`${eT} a before-frame listener threw`, kk)
    }

    function RE(kk) {
      var Rk, jk;
      const rk = qc;
      if (null === rk) return;
      if (QE()) return void vU.shown();
      const Yk = vU.end(kk, performance.now());
      if (null === Yk) return;
      const {
        cause: Qk,
        census: wk,
        loadSteps: Tk
      } = AE(rk), ck = {
        cause: Qk,
        bound: 0 !== (Tk & Qr.U.PlayerBound),
        preload: 0 !== (Tk & Qr.U.JoinPreload),
        startupLoaded: DE(),
        renderPending: null !== (Rk = null === (jk = rk.lastHeader) || void 0 === jk ? void 0 : jk.renderPending) && void 0 !== Rk ? Rk : 0,
        wait: rk.readFirstViewWait(0, 0),
        canvasEmpty: null !== lU && (0, cY.d)(lU.element, lU.canvas)
      };
      ck.bound && null === ck.wait && console.warn(`${eT} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Pr.reportFirstViewUnshown)(sU, Yk, ck, wk, zc), "hidden" !== kk && "pagehide" !== kk || (0, Pr.flushCrashReports)(lR.e)
    }

    function jE() {
      document.hidden ? (gU = !0, RE(YE())) : vU.pageShown(performance.now())
    }

    function rE() {
      RE(document.hidden ? YE() : "pagehide")
    }

    function YE() {
      return (0, nr.c)(performance.now()) ? "ad" : "hidden"
    }

    function QE() {
      var kk;
      return !0 === (null === (kk = qc) || void 0 === kk ? void 0 : kk.isStopped) || wA || (0, Hw.h)()
    }

    function wE() {
      var kk, Rk, jk;
      return null !== (kk = null !== (Rk = null === (jk = Vy) || void 0 === jk ? void 0 : jk.game) && void 0 !== Rk ? Rk : Jy) && void 0 !== kk ? kk : ""
    }

    function TE() {
      iU || (iU = !0, fU.start(performance.now(), document.hidden, Hc && null !== qc ? "core_ready" : "boot") && (VU = !0, document.addEventListener("visibilitychange", yE), window.addEventListener("pagehide", UE), kA && (ck.l.subscribe("leftPlayPage", (() => {
        cE("left")
      })), ck.l.subscribe("joinFailed", (() => {
        fU.done()
      }))), (0, Pr.warmCrashCounts)()))
    }

    function cE(kk) {
      var Rk, jk;
      if (QE() || "left" !== kk && kA && !(0, qr.c)(window.location.pathname)) return void fU.done();
      const rk = performance.now(),
        Yk = fU.end(kk, rk);
      if (null === Yk) return;
      const Qk = null !== (Rk = null === (jk = (0, Ck.e)()) || void 0 === jk ? void 0 : jk.endedAt) && void 0 !== Rk ? Rk : null,
        wk = (0, Ck.i)() ? "showing" : null !== Qk && Qk >= rk - Yk.waitedMs ? "shown" : "none";
      (0, Pr.reportBootUnshown)(wE(), Yk, {
        matchmaking: (0, Yj.b)(),
        pack: (0, Dk.e)(),
        videoAd: wk
      }, zc), "hidden" !== kk && "pagehide" !== kk || (0, Pr.flushCrashReports)(lR.e)
    }

    function yE() {
      document.hidden ? cE("hidden") : fU.pageShown(performance.now())
    }

    function UE() {
      cE(document.hidden ? "hidden" : "pagehide")
    }

    function AE(kk) {
      const Rk = (0, kR.i)(),
        jk = (0, kR.o)(),
        rk = null === Rk || null === jk ? null : jk.readDrawCensus(Rk.api),
        Yk = kk.headerWord(Qr.K.LoadSteps);
      return {
        cause: (0, TY.i)(Yk, rk),
        census: rk,
        loadSteps: Yk
      }
    }
    const CE = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function EE(kk) {
      return Object.entries(CE).filter((Rk => {
        let [jk] = Rk;
        return 0 !== (kk & Qr.V[jk])
      })).map((kk => {
        let [, Rk] = kk;
        return Rk
      }))
    }

    function GE(kk) {
      var Rk;
      if (HU) return void
      function(kk) {
        var Rk;
        const jk = !0 === (null === (Rk = kU) || void 0 === Rk ? void 0 : Rk.activated) ? kU.join : null,
          rk = tU.take(kk.headerWord(Qr.K.LoadSteps), {
            activated: jk,
            joining: xy,
            joined: null !== ty
          });
        if (0 === rk) return;
        const Yk = performance.now();
        for (const Qk of EE(rk))(0, Lk.C)(Qk, Yk)
      }(kk);
      if (null === XU && DE() && (XU = performance.now()), null === ty || 0 === (kk.headerWord(Qr.K.LoadSteps) & Qr.U.PlayerBound) ? JU = null : JU ??= performance.now(), null === xy && null === ty) return;
      null === XU || xU || (xU = !0, (0, Lk.Q)("wasm_startup_loaded", XU));
      let jk = 0;
      null !== ty ? jk = -1 : !0 === (null === (Rk = kU) || void 0 === Rk ? void 0 : Rk.activated) && (jk = ~Qr.V.TerrainDrawn);
      const rk = kk.headerWord(Qr.K.LoadSteps) & jk & ~oU;
      if (0 === rk) return;
      oU |= rk;
      const Yk = performance.now();
      0 !== (rk & Qr.V.PlayerChunk) && (fU.done(), vU.playerChunk(Yk, document.hidden), sU = wE(), (0, Pr.warmCrashCounts)());
      for (const Qk of EE(rk))(0, Lk.Q)(Qk, Yk)
    }

    function LE() {
      return yU && DE()
    }

    function DE() {
      return wy && bE()
    }

    function bE() {
      return null === Mc || Mc.startupDone
    }

    function BE(kk, Rk) {
      const jk = Nc;
      (null === jk || void 0 === jk ? void 0 : jk.conn) === kk ? IE(jk, Rk) : Fy++
    }

    function IE(kk, Rk) {
      const {
        ws: jk
      } = kk;
      return jk.readyState === WebSocket.OPEN ? (jk.send(Rk), !0) : jk.readyState === WebSocket.CONNECTING && kk.pendingBytes + Rk.byteLength <= yc ? (kk.pending.push(Rk.slice()), kk.pendingBytes += Rk.byteLength, !0) : (Fy++, !1)
    }

    function dE() {
      return null !== ty && LE()
    }

    function lE() {
      var kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk;
      wA = !0, WU.stop(), eU.end(), (0, DT.endLookDebugTake)(), lT = null, CC(), (0, Mk.L)().unlockPointer(), (0, Mk.H)(null), null === (kk = Oc) || void 0 === kk || kk(), Oc = null, null === (Rk = (0, kR.o)()) || void 0 === Rk || Rk.followCursorAim(null), (0, lj.E)(), (0, kR.f)(), pc.stop(), null === (jk = pU) || void 0 === jk || jk(), pU = null, null === (rk = zU) || void 0 === rk || rk(), zU = null, null === (Yk = FU) || void 0 === Yk || Yk(), FU = null, (0, bw.l)(), AT(null), null === (Qk = SU) || void 0 === Qk || Qk.stop(), SU = null, null === (wk = qU) || void 0 === wk || wk.stop(), qU = null, (0, EY.k)(null), null === (Tk = vc) || void 0 === Tk || Tk(), vc = null, null === (ck = fc) || void 0 === ck || ck.stop(), fc = null, null === (yk = uc) || void 0 === yk || yk.stop(), uc = null, null !== (Uk = Kc) && void 0 !== Uk && null !== (Ak = Uk.textures) && void 0 !== Ak && Ak.assets && (0, Aw.k)(null), null === (Ck = Kc) || void 0 === Ck || Ck.stop(), Kc = null, ac = null;
      const Ik = Pc;
      Pc = null, Ik && (Ik.stop(), JE(Ik)), null === (Ek = Yy) || void 0 === Ek || Ek.dispose(), Yy = null, null === (Gk = Qy) || void 0 === Gk || Gk.dispose(), Qy = null, Mc = null, null === (Lk = Ry) || void 0 === Lk || Lk(), Ry = null, null === (Dk = ec) || void 0 === Dk || Dk(), ec = null, null !== dy && (clearTimeout(dy), dy = null), null === (bk = Wc) || void 0 === bk || bk.stop(), Wc = null, FA(), Gw.b.release(), QC();
      const dk = jy;
      jy = null;
      try {
        null === dk || void 0 === dk || dk.dispose()
      } catch (lk) {
        console.warn(`${eT} the sky's images didn't release`, lk)
      }(0, Qw.f)(null), null === (Bk = lc) || void 0 === Bk || Bk.pagePreviews().endSession(null === (0, sR.m)())
    }

    function SE(kk) {
      if (!(0, yk.g)() || null !== AA) return;
      let Rk = null,
        jk = null,
        rk = !1,
        Yk = !1;
      const Qk = {
        cancel: () => {
          var kk;
          rk = !0, Yk || (0, bw.e)().releaseHeld(), null !== Rk && (clearTimeout(Rk), Rk = null), null === (kk = jk) || void 0 === kk || kk(), jk = null, AA === Qk && (AA = null)
        }
      };
      AA = Qk;
      let wk = performance.now();
      const Tk = () => {
          Rk = setTimeout(ck, 500)
        },
        ck = () => {
          var ck, Uk;
          if (Rk = null, rk) return;
          const Ak = (Ck = function(kk) {
            var Rk, jk;
            const rk = qc;
            return {
              on: (0, yk.g)(),
              playPage: kA,
              sessionLive: Hc && null !== rk && !rk.isStopped && !wA && !UA,
              inGame: null !== ty || null !== xy || null !== kU,
              replay: kk,
              leaveShown: null !== rU || null !== sy,
              socketOpen: null !== Nc && !Nc.left,
              leaveUnwalked: ay || Sy || ly,
              previewsOpen: null !== lc && !lc.pagePreviews().canDropInstance(),
              previewsStopped: null !== (Rk = null === (jk = lc) || void 0 === jk ? void 0 : jk.pagePreviews().isStopped) && void 0 !== Rk && Rk,
              loaderCan: (0, uR.c)()
            }
          }(kk())).on ? Ck.playPage ? Ck.sessionLive ? Ck.inGame ? {
            reason: "inGame",
            wait: "never"
          } : Ck.replay ? {
            reason: "replay",
            wait: "never"
          } : Ck.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : Ck.loaderCan ? Ck.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : Ck.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : Ck.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : Ck.previewsOpen ? {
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
          var Ck;
          if (null === Ak) return Yk = !0, Qk.cancel(), void
          function() {
            var kk, Rk, jk, rk, Yk, Qk, wk, Tk;
            const ck = qc;
            if (null === ck) return;
            const yk = performance.now();
            let Uk = null;
            try {
              Uk = (0, sR.o)()
            } catch {
              Uk = null
            }
            const Ak = null === Uk ? 0 : Uk.buffer.byteLength / 1048576;
            ck.retire(), lE(), null === (kk = yA) || void 0 === kk || kk(), yA = null;
            const Ck = null === (Rk = null === (jk = lc) || void 0 === jk ? void 0 : jk.pagePreviews().dropInstance()) || void 0 === Rk || Rk;
            null === (rk = cA) || void 0 === rk || null === (Yk = rk.__destroy_into_raw) || void 0 === Yk || Yk.call(rk), cA = null, qc = null, Fc = null, Lc = null, Dc = null, yU = !1, CU = null, (0, qj.g)(null), UU = null, lU = null, Ty = null, wy = !1, SA.forgetInstance(), null === (Qk = lc) || void 0 === Qk || Qk.pageBuiltInAnimationPack().forgetInstance(), null === (wk = uj.wasmNetReady) || void 0 === wk || wk.call(uj, (() => 0)), delete window[Pw], mc = null;
            const Ek = rA;
            if (rA = null, YA = null === Ek ? 0 : zj(Ek), null === (Tk = jA) || void 0 === Tk || Tk.remove(), jA = null, !Ck) return void aC("the previews kept the page's renderer as the core recycled");
            try {
              var Gk;
              null === (Gk = Uk) || void 0 === Gk || Gk.grow(0)
            } catch (Lk) {
              console.warn(`${eT} the old core's memory would not detach its views`, Lk)
            }
            if ((0, ew.k)(), !(0, uR.s)()) return void aC("the loader kept the core's instance as it recycled");
            Uk = null, Hc = !1, tc = oc(), wA = !1, UA = !0, CA++, pc.resume(), (0, Hw.d)(), globalThis.__bloxdCoreRecycles = CA, console.info(`${eT} core recycled: ${Ak.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-yk)} ms`)
          }();
          const Ek = null !== (ck = null === (Uk = lc) || void 0 === Uk ? void 0 : Uk.pagePreviews()) && void 0 !== ck ? ck : null;
          if ("previews" !== Ak.wait || null === Ek) return "poll" !== Ak.wait || performance.now() - wk >= 15e3 ? (Qk.cancel(), void console.info(`${eT} core kept: ${Ak.reason}`)) : void Tk();
          jk = Ek.onIdle((() => {
            jk = null, rk || (wk = performance.now(), Tk())
          }))
        };
      (0, yk.c)().then((kk => {
        if (!rk) {
          if (null !== kk) return Qk.cancel(), void console.info(`${eT} core kept: ${kk}`);
          wk = performance.now(), Tk()
        }
      }))
    }

    function qE() {
      pc.freeSounds()
    }

    function nE() {
      var kk;
      if (null === (kk = AA) || void 0 === kk || kk.cancel(), !UA) return;
      UA = !1;
      const Rk = performance.now();
      dA(TA, (() => {})), tc.then((kk => {
        console.info(`${eT} core rebooted after recycle ${CA}: ${null===kk?"failed":"running"} in ${Math.round(performance.now()-Rk)} ms`)
      }))
    }

    function KE(kk, Rk) {
      var jk, rk;
      const Yk = null !== (jk = null === (rk = Pc) || void 0 === rk ? void 0 : rk.details()) && void 0 !== jk ? jk : {},
        Qk = kk.site === OT || kk.site === MT || kk.site === Pr.RENDER_RELOAD_SITE || kk.site === kc ? kk.error instanceof WebAssembly.RuntimeError || kk.error instanceof Gr.d : !(0, Br.O)(kk.error) && (0, lr.O)(kk);
      Qk && kk.error instanceof Error && (0, sR.J)(kk.error);
      const wk = Qk || kk.site === lr.B ? (0, Pr.readTrap)(kk.error) : null,
        Tk = null !== wk && (0, cr.f)(wk.kind, wk.refusedBytes) ? wk.refusedBytes : 0,
        ck = (0, ir.l)(),
        yk = null === mc ? (0, kw.m)(function() {
          try {
            return (0, sR.o)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Tk, ck) : mc.ceilingMayRefuse(Tk, ck),
        Uk = Tk > 0 && !yk && pC() && !(0, Hw.h)() ? (0, ir.o)() : void 0;
      var Ak;
      if (lE(), (0, Hw.h)()) return MU.releaseNow(), console.warn(`${eT} the session stopped at ${kk.site} as the page reloads`, kk.error), void((0, Br.O)(kk.error) || (null === (Ak = kk.header) || void 0 === Ak ? void 0 : Ak.lastError) === Yr.D.CoreBusy || (0, Pr.reportStoppedCore)(kk, Rk, wk, {
        memoryDetails: Yk,
        memoryStep: Uk
      }));
      (0, Pr.showCrash)(kk, Rk, wk, {
        memoryDetails: Yk,
        memoryStep: Uk
      })
    }

    function aE(kk) {
      var Rk, jk;
      let {
        text: rk,
        reload: Yk,
        stillBlocked: Qk
      } = kk;
      if (QA) return;
      QA = !0, fU.done(), (0, Or.kb)(), null === (Rk = rU) || void 0 === Rk || Rk.abort(), rU = null, Gw.b.release();
      const wk = kA ? null !== (jk = rk.cancel) && void 0 !== jk ? jk : "general:back" : null;
      !async function(kk, Rk, jk) {
        let rk = kk;
        for (; await NR(rk) && Rk;) {
          if (null === jk || Hj(!1) || Hj(!0)) return void(0, lR.m)();
          rk = jk
        }
        kA && (0, lR.i)("/")
      }({
        ...rk,
        cancel: wk
      }, Yk, null === Qk ? null : {
        ...Qk,
        cancel: wk
      })
    }

    function pE(kk, Rk) {
      const jk = performance.now();
      return !(jk - py[kk] < Uc) && (py[kk] = jk, console.warn(`${eT} ${Rk}`), !0)
    }

    function zE(kk) {
      const {
        input: Rk,
        net: jk,
        worker: rk
      } = kk.rings, Yk = kk.optionsDropped, Qk = Rk.dropped + Yk + jk.dropped + rk.dropped + Fy;
      Qk !== zy && pE("dropped", `${Qk} records dropped so far (input ${Rk.dropped}, options ${Yk}, net ${jk.dropped}, worker ${rk.dropped}, net-out ${Fy})`) && (zy = Qk)
    }

    function FE() {
      var kk, Rk;
      const jk = (0, Wr.g)();
      if (null === jk) return null;
      const rk = (0, Dw.j)((0, QY.g)(jk), (0, bw.e)().distanceCeiling());
      return {
        ...rk,
        horizontal: Math.min(rk.horizontal, null !== (kk = null === (Rk = Pc) || void 0 === Rk ? void 0 : Rk.shedDistanceInUse()) && void 0 !== kk ? kk : 1 / 0)
      }
    }

    function HE(kk) {
      var Rk;
      return (null === (Rk = rA) || void 0 === Rk ? void 0 : Rk.surface) === kk
    }
    const ZE = new WeakSet;

    function oE(kk) {
      var Rk, jk;
      return {
        samples: yU ? dU : null,
        sunShadows: kk,
        renderDistance: null !== (Rk = null === (jk = FE()) || void 0 === jk ? void 0 : jk.horizontal) && void 0 !== Rk ? Rk : null
      }
    }

    function tE(kk) {
      Jy = kk, (0, Or._)()
    }

    function XE() {
      var kk, Rk, jk;
      const rk = FE();
      return {
        ...null === (kk = Pc) || void 0 === kk ? void 0 : kk.pageKillSnapshot(),
        renderDistance: null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.horizontal) && void 0 !== Rk ? Rk : null,
        renderDistanceVertical: null !== (jk = null === rk || void 0 === rk ? void 0 : rk.vertical) && void 0 !== jk ? jk : null,
        chunkCap: hc,
        budgetBasis: gc,
        renderBackend: (0, Hw.K)(),
        adPreload: Ny,
        ...(0, bw.e)().snapshot(),
        ...CA > 0 && {
          coreRecycles: CA
        },
        ...(0, Ok.l)(),
        ...(0, Mr.e)(Jy)
      }
    }

    function xE() {
      var kk, Rk, jk, rk;
      if (null === Pc) return UA ? function() {
        const kk = new jT.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => YA,
            jsHeapBytes: jT.m,
            jsHeapFloorBytes: (0, jT.j)((0, jY.d)())
          }),
          Rk = (0, sR.G)() ? (0, sR.o)().buffer.byteLength : 0;
        return kk.read(Rk), {
          wasmMainMiB: Math.round(Rk / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: CA,
          ...kk.snapshot(),
          renderBackend: (0, Hw.K)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Yk = null !== (kk = null === (Rk = lU) || void 0 === Rk ? void 0 : Rk.canvas) && void 0 !== kk ? kk : null;
      return {
        ...Pc.pageKillSnapshot(),
        renderBackend: (0, Hw.K)(),
        canvasW: null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk.width) && void 0 !== jk ? jk : null,
        canvasH: null !== (rk = null === Yk || void 0 === Yk ? void 0 : Yk.height) && void 0 !== rk ? rk : null,
        canvasMP: null === Yk ? null : Math.round(Yk.width * Yk.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Yk ? null : dU,
        ...CA > 0 && {
          coreRecycles: CA
        }
      }
    }

    function JE(kk) {
      var Rk;
      console.info(`${eT} wasm memory at the session's end`, kk.details());
      const {
        wasmMainMiB: jk,
        wasmWorkersMiB: rk,
        peakStoredChunks: Yk
      } = kk.pageKillSnapshot(), Qk = navigator.deviceMemory;
      (0, Bk.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: jk,
        wasmWorkersMiB: rk,
        peakStoredChunks: Yk
      }, {
        client: "wasm",
        renderBackend: null !== (Rk = (0, Hw.K)()) && void 0 !== Rk ? Rk : "none",
        os: (0, kY.getOperatingSystem)(),
        deviceMemory: String(null !== Qk && void 0 !== Qk ? Qk : "unreported")
      })
    }

    function NE() {
      null !== Pc && (Pc.refreshStats(), JE(Pc))
    }

    function vE(kk, Rk) {
      if (!kk.isStopped) try {
        Rk()
      } catch (jk) {
        kk.crash(lr.E, jk)
      }
    }

    function fE() {
      return ic ??= jk.e(101).then((() => jk(56351))).catch((kk => {
        throw ic = null, kk
      })), ic
    }
    async function iE() {
      const {
        createWorldgenWorker: kk,
        worldgenWorkerReady: Rk
      } = await fE();
      return await Rk(), kk
    }

    function VE(kk) {
      var Rk;
      null === (Rk = ic) || void 0 === Rk || Rk.then(kk, (() => {}))
    }
    const sE = {
      joined: () => ty,
      halted: () => wA
    };

    function uE() {
      return performance.now() - Math.max(by, By) >= Ac
    }

    function PE(kk) {
      const Rk = document.hidden || Iy ? "all" : "budget";
      Iy = !0;
      const jk = WC(kk, !1, Rk);
      var rk;
      jk && (zE(kk), null === (rk = Pc) || void 0 === rk || rk.afterFrame());
      return jk
    }

    function mE(kk) {
      kk.isStopped || 0 === kk.rings.net.cursor || uE() && !PE(kk) || kk.rings.net.cursor > 0 && performance.now() - By >= Ac / 2 && function(kk) {
        dy ??= setTimeout((() => {
          dy = null, mE(kk)
        }), Ac)
      }(kk)
    }

    function hE(kk, Rk) {
      return async function(kk, Rk, jk) {
        let {
          stop: rk,
          stillWanted: Yk,
          beforeReload: Qk
        } = jk;
        const wk = await (0, tQ.l)(kk, {
          stillWanted: Yk,
          beforeReload: async () => {
            rk(), await Promise.all([(0, Pr.flushCrashReports)(lR.e), null === Qk || void 0 === Qk ? void 0 : Qk()])
          },
          reload: lR.m
        });
        return wk || Rk(), wk
      }(kk, Rk, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: lE
      })
    }
    let gE = !1;

    function eE() {
      return gE = !0, async function(kk, Rk, rk) {
        const {
          gamePackSource: Yk
        } = await jk.e(164).then((() => jk(44307)));
        await NC.packStep(kk, ((jk, Qk) => jk.packForGame(kk, Yk(Rk), Qk, rk)), rk)
      }(...arguments)
    }

    function WE(kk) {
      ! function(kk, Rk) {
        kk((kk => {
          null === kk || void 0 === kk || kk.subscribe((kk => {
            let {
              pack: jk,
              gameSource: rk
            } = kk;
            Rk(null === rk || null === jk ? null : {
              pack: jk,
              source: "" === rk ? null : rk
            })
          }))
        }))
      }(XC, kk)
    }
    let OE = !1,
      ME = null,
      kG = !1,
      RG = !1;

    function jG() {
      var kk;
      OE || (OE = !0, xR = (kk, Rk) => (0, aR.v)(pR.i.get().getCurrentLanguageCode(), kk, Rk), IA("play", IR), (0, Ek.q)(new LG), Tk.gameBridge.attach(cR), cG().catch((() => {})), (0, kR.p)((kk => {
        HR(kk.setTextHost)
      })), kk = QG, YU.add(kk), function(kk) {
        for (const Rk of Uy) kk(Rk);
        Ay.add(kk)
      }((kk => {
        YG(rG[kk])
      })))
    }
    const rG = {
      booted: Qk.k.INITIALISE_NOA,
      texturesIn: Qk.k.REGISTRATION,
      modelsIn: Qk.k.SETUP_LIFEFORMS
    };

    function YG(kk) {
      ck.l.EA("matchmakeAndPlayStepCompleted", {
        step: kk,
        totalSubSteps: 1
      })
    }

    function QG(kk) {
      if (!kG) return;
      const {
        gameNameWithVariation: Rk,
        lobbyName: jk
      } = (0, Ek.e)();
      if (kk.code === rk.c.serverUpdating.code && !(0, Ek.n)()) return (new LG).leaveLive(), void TG(Rk, jk);
      hk.d.leftGame(Rk, kk.code), ck.l.EA("unwantedLeftGame", {
        reason: wG(kk),
        requiresRefresh: kk.requiresRefresh,
        canReconnect: null !== kk.reconnect,
        automaticallyReconnect: kk.reconnecting,
        canPlayAgain: kk.canPlayAgain,
        gameNameWithVariation: Rk,
        lobbyName: jk,
        leaveCode: kk.code
      }), (new LG).leaveLive()
    }

    function wG(kk) {
      return null !== kk.reasonKey ? {
        translationKey: kk.reasonKey
      } : "gameOrPluginKick" === kk.name ? (0, vR.e)(kk.reason) : `You have disconnected from the server.\n${kk.reason}`
    }

    function TG(kk, Rk) {
      var rk;
      rk = (0, Uk.w)(kk, Rk), Promise.resolve().then((() => jk(2034))).then((kk => {
        let {
          navigatePreserveSearch: Rk
        } = kk;
        Rk(rk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", kk), (0, lR.i)(rk)
      }))
    }

    function cG() {
      return ME ??= Promise.all([jk.e(104), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(125), jk.e(351), jk.e(352), jk.e(115), jk.e(337), jk.e(323), jk.e(314), jk.e(129), jk.e(66)]).then((() => jk(44226))).then((kk => {
        try {
          kk.attachPlayGameSources()
        } catch (Rk) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Rk),
            function(kk) {
              tc.then((Rk => {
                null === Rk || Rk.isStopped || wA ? console.warn(`${eT} the play sources threw as they attached, after the client stopped`, kk) : KE({
                  site: kc,
                  error: kk,
                  header: null
                }, zc)
              }))
            }(Rk), Rk
        }
      }), (kk => {
        throw ME = null, new kR.e(kk)
      })), ME
    }

    function yG() {
      const kk = (0, UR.f)().catch((kk => {
        throw new kR.e(kk)
      }));
      return Promise.all([cG(), kk]).then((() => {}))
    }
    async function UG(kk, Rk) {
      jG(), gE = !0, kG = !0;
      let jk = {
          place: kk.place,
          matchedAt: kk.matchedAt
        },
        wk = kk.place.gameNameWithVariation;
      const Tk = (0, Ck.i)();
      let ck = null;
      const yk = await nA({
        matchmake: async () => {
          let Rk = jk;
          if (jk = null, null === Rk) {
            const jk = await kk.rematch();
            if (jk.isError()) throw ck = jk.asError().forward(), new Error(jk.asError().message);
            Rk = {
              place: jk.getValue(),
              matchedAt: performance.now()
            }
          }
          wk = Rk.place.gameNameWithVariation, await (0, Dk.i)();
          return {
            target: await (0, ER.f)(kk.userContext, Rk.place, xC(), Tk),
            matchedAt: Rk.matchedAt,
            freshMs: ER.b
          }
        },
        pageReady: yG,
        onFailure: (kk, Rk) => {
          null === ck && function(kk, Rk) {
            fU.done(), (0, Pr.reportPageJoinFailure)(kk, zc, Rk)
          }(kk, {
            sinceJoinStartMs: Rk,
            game: wk
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => kk.userContext.invalidateTrafficCode(),
        signal: Rk
      });
      switch (yk.kind) {
        case "joined":
          if (Tk) {
            setTimeout((() => {
              ik.ready()
            }), 0);
            const {
              game: kk
            } = yk;
            (0, Ck.A)((() => {
              kk.endJoinAd() && ((0, Lk.A)(), ik.adEnded())
            }))
          }
          return RG || (RG = !0, Pk.k.setItem(sk.Ub, Pk.k.getItem(sk.Ub) + 1), (0, uk.is99NightsCrazyGamesBundle)() && Pk.k.setItem(sk.Sb, Pk.k.getItem(sk.Sb) + 1)), kG ? (YG(Qk.k.CONNECT_TO_GAME_SERVER), YG(Qk.k.SHADER_PACK), function() {
            var kk, Rk;
            return null !== (kk = null === (Rk = Ty) || void 0 === Rk ? void 0 : Rk.runsInJoinedGame()) && void 0 !== kk && kk
          }() && (0, Vk.reportShaderPackSession)(kk.userContext, wk).catch((kk => {
            console.error("Failed to report the shader pack session", kk)
          })), function() {
            const kk = function() {
              var kk, Rk;
              return null !== (kk = null === (Rk = Ty) || void 0 === Rk ? void 0 : Rk.couldntRunInJoinedGame()) && void 0 !== kk ? kk : null
            }();
            null !== kk && (0, Vk.reportShaderPackCouldntRun)(kk)
          }(), Yk.b.value(void 0)) : GG("The server ended the game as it joined");
        case "failed":
          if (!yk.reloading) {
            if (null !== ck) return ck;
            if ((yk.error instanceof AR.l || yk.error instanceof AR.c) && yk.error.code === rk.c.serverUpdating.code) {
              if (Rk.aborted) return GG("Left the game while it loaded");
              const {
                gameNameWithVariation: kk,
                lobbyName: jk
              } = (0, Ek.e)();
              return TG(kk, jk), GG("The server is updating")
            }
            return yk.error instanceof dR.e ? Yk.b.errorWithCode(yk.error.messageKey, Qk.k.SHADER_PACK, {
              severity: "medium"
            }) : Yk.b.errorWithCode(function(kk) {
              if (kk instanceof AR.y || kk instanceof Wk.e) return kk.message;
              if (AG(kk)) return (0, yR.j)(kk.code, kk.serverText);
              return yR.c
            }(yk.error), Qk.k.CONNECT_TO_GAME_SERVER, {
              error: CG(yk.error) ? yk.error : void 0,
              severity: EG(yk.error),
              gameServerUnreachable: (0, CR.e)(yk.error),
              joinFailure: (0, CR.l)(yk.error),
              rematch: (0, gk.e)(yk.error),
              gameRefused: (0, ek.e)(yk.error)
            })
          }
          return GG("Reloading into the new build");
        case "stopped":
          return GG("The game client stopped, and shows why");
        case "ij":
          return GG("Left the game while it loaded")
      }
    }

    function AG(kk) {
      return kk instanceof AR.l || kk instanceof AR.c && "attach" !== kk.stage
    }

    function CG(kk) {
      return !(kk instanceof AR.y) && !AG(kk) && void 0 === (0, CR.e)(kk)
    }

    function EG(kk) {
      return AG(kk) ? kk instanceof AR.c && (0, yR.f)(kk.code).requiresRefresh ? "medium" : "low" : CG(kk) || kk instanceof AR.y ? "medium" : "low"
    }

    function GG(kk) {
      return Yk.b.errorWithCode(kk, Qk.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        ij: !0
      })
    }
    class LG {
      leave(kk) {
        if ((0, Ok.e)()) {
          var Rk, jk;
          if ((0, wk.c)()) return;
          (0, Gk.b)(!0 === (null === (Rk = (0, Ok.t)()) || void 0 === Rk || null === (jk = Rk.currentViewer) || void 0 === jk ? void 0 : jk.unsavedChanges), kk)
        } else this.leaveLive()
      }
      leaveLive() {
        var kk;
        gE && (null === (kk = xC()) || void 0 === kk || kk.endGamePack());
        if (!kG) return;
        kG = !1, (0, mk.h)();
        try {
          var Rk;
          null === (Rk = (0, kR.o)()) || void 0 === Rk || Rk.clearWasmCameraScreen()
        } catch (rk) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", rk)
        }
        const {
          gameNameWithVariation: jk
        } = (0, Ek.e)();
        try {
          fA((0, yk.g)())
        } finally {
          (0, Ek.s)({
            websocketUrl: null
          }), ck.l.EA("leaveGame", {
            gameNameWithVariation: jk
          }), (0, Ak.ab)(), SE(Ok.e)
        }
      }
      isReplay() {
        return (0, Ok.e)()
      }
    }
  },
  44111: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      e: () => rk,
      h: () => Tk,
      k: () => wk
    });
    const rk = 12e4,
      Yk = 3e4,
      Qk = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: kk => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        })
      };

    function wk(kk) {
      return `it sent no start within ${Math.round(kk)} ms`
    }
    class Tk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qk;
        this.timeoutMs = kk, this.onTimeout = Rk, this.now = jk, this.visibility = rk, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = rk.listen((() => {
          this.onVisibility()
        })), rk.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const kk = this.step;
        return null === kk ? 0 : Math.min(this.now() - kk.at, kk.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const kk = this.timeoutMs - this.counted;
        if (kk <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Rk = Math.min(kk, 5e3);
        this.step = {
          at: this.now(),
          ms: Rk
        }, this.arm(Rk, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(kk, Rk) {
        this.timer = setTimeout((() => {
          this.timer = null, Rk()
        }), kk)
      }
    }
  },
  38874: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(933);

    function Yk(kk) {
      return [Math.max(rk.e.maxChunkHorizAddDistance, kk[0]), Math.max(rk.e.maxChunkVertAddDistance, kk[1])]
    }
  },
  44044: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    const rk = {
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
for (const kk in modules) Object.freeze(modules[kk]);