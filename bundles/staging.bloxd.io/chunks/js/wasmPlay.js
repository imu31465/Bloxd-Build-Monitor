export const id = 93;
export const ids = [92, 93];
export const modules = {
  43727: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw,
      e: () => Dw
    });
    const Fw = "The world isn't loaded, so no blocks can be seen.",
      Dw = "The world isn't loaded, so nothing in it can be seen."
  },
  42338: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      g: () => jw,
      k: () => ew,
      o: () => Kw,
      r: () => Lw,
      t: () => ow
    });
    var Fw = Uw(76),
      Dw = Uw(978);
    const uw = {
      frame: ww => {
        const Pw = requestAnimationFrame((() => {
          ww()
        }));
        return () => {
          cancelAnimationFrame(Pw)
        }
      },
      afterFrame: ww => {
        const Pw = setTimeout(ww, 0);
        return () => {
          clearTimeout(Pw)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class jw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw.d,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uw,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ww, this.page = Pw, this.onHiddenMount = Uw, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ww(), () => {}) : (Pw ? this.waiting.unshift(ww) : this.waiting.push(ww), this.schedule(), () => {
          const Pw = this.waiting.indexOf(ww);
          Pw >= 0 && (this.waiting.splice(Pw, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ww) {
        this.finishing = !0, this.allMounted.length = 0;
        const Pw = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ww() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Pw))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Pw() : this.page.afterFrame(Pw)
      }
      whenAllMounted(ww) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ww(), () => {}) : (this.allMounted.push(ww), () => {
          const Pw = this.allMounted.indexOf(ww);
          Pw >= 0 && this.allMounted.splice(Pw, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Pw = performance.now();
        for (; this.waiting.length > 0 && ww() && (this.mountNext(), !(performance.now() - Pw >= 30)););
      }
      mountWhile(ww) {
        for (; this.waiting.length > 0 && ww();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ww => {
          this.cancelIdle = null, this.mountForTask((() => ww.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ww = this.waiting.shift(),
          Pw = !this.shown,
          Uw = performance.now();
        try {
          ww()
        } finally {
          Pw && this.onHiddenMount(performance.now() - Uw), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ww of this.allMounted.splice(0)) ww()
        }
      }
      stop() {
        var ww, Pw, Uw;
        null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.cancelIdle = null, null === (Pw = this.cancelFrame) || void 0 === Pw || Pw.call(this), this.cancelFrame = null, null === (Uw = this.cancelAfterFrame) || void 0 === Uw || Uw.call(this), this.cancelAfterFrame = null
      }
    }
    let pw = null;

    function ow(ww) {
      return pw = ww, () => {
        pw === ww && (pw = null)
      }
    }

    function Lw() {
      var ww;
      null === (ww = pw) || void 0 === ww || ww.hurry()
    }

    function Kw(ww) {
      null !== pw ? pw.finish(ww) : ww()
    }
    const tw = (0, Fw.createContext)(null);

    function ew(ww) {
      let {
        children: Pw,
        first: Uw = !1
      } = ww;
      const Dw = (0, Fw.useContext)(tw),
        [uw, jw] = (0, Fw.useState)(null === Dw);
      return (0, Fw.useEffect)((() => {
        if (!uw && null !== Dw) return Dw.request((() => {
          jw(!0)
        }), Uw)
      }), [Uw, uw, Dw]), uw ? (0, Fw.createElement)(Fw.Fragment, null, Pw) : null
    }
  },
  12205: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return 0 === ww.length ? 0 : ww[Math.min(ww.length - 1, Math.floor(Pw * ww.length))]
    }

    function Dw(ww) {
      return ww.toFixed(1)
    }
    Uw.d(Pw, {
      b: () => Dw,
      e: () => Fw
    })
  },
  38320: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = new Set(["chunkBorders"])
  },
  42097: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      f: () => Fw
    });
    const Fw = 3,
      Dw = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38838: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => Kw
    });
    var Fw = Uw(2069),
      Dw = Uw(4905),
      uw = Uw(4920);

    function jw(ww) {
      var Pw;
      return {
        ...Dw.c.store,
        yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
      }
    }

    function pw(ww, Pw) {
      ww instanceof Promise ? ww.then(Pw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : Pw(ww)
    }
    class ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var Pw;
        this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
      }
      resize(ww, Pw) {
        var Uw;
        this.size = {
          width: ww,
          height: Pw
        }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Lw {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, Pw) {
        var Uw;
        this.cosmetics.set(ww, Pw), null === (Uw = this.opened) || void 0 === Uw || Uw.setCosmetic(ww, Pw)
      }
      setNametag(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setNametag(ww)
      }
      playEmote(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.playEmote(ww)
      }
      setArmour(ww) {
        var Pw;
        this.armour = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setArmour(ww)
      }
      setParked(ww) {
        var Pw;
        this.parked = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setParked(ww)
      }
      setStill(ww) {
        var Pw;
        this.still = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setStill(ww)
      }
      setOrbit(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var Pw;
        await this.ready, await (null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
      }
      drawWaitState() {
        var ww, Pw, Uw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, Pw, Uw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw || null === (Uw = Pw.cantDraw) || void 0 === Uw ? void 0 : Uw.call(Pw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        this.size = Uw, null === (ww = this.opened) || void 0 === ww || ww.resize(...Uw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Kw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ww) {
        return new ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ww, Pw) {
        return new Lw(this.current().openCharacter(ww, Pw))
      }
    };
    (0, uw.e)((() => Kw.client()))
  },
  43811: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      reportLowDroppedToClassic: () => Qw,
      reportShaderPackCouldntRun: () => tw,
      reportShaderPackFailedInGame: () => ew,
      reportShaderPackSession: () => hw
    });
    var Fw = Uw(776),
      Dw = Uw(943),
      uw = Uw(1987),
      jw = Uw(2414),
      pw = Uw(1998),
      ow = Uw(41747),
      Lw = Uw(1235),
      Kw = Uw(5685);

    function tw(ww) {
      (0, jw.reportClientError)("matchmake_failed", ww, Fw.n[Fw.n.SHADER_PACK])
    }

    function ew() {
      tw("shaderPack:failedToCompile"), Kw.shaderPackPage.loadActivePreset().then((async ww => {
        if (null !== ww && void 0 !== ww && ww.presetCopy) {
          const {
            turnOffFailedPreset: Pw
          } = await Uw.e(186).then((() => Uw(9659)));
          await Pw(ww.presetCopy)
        }
      })).catch((ww => {
        console.error("Failed to turn off the shader pack preset", ww)
      }))
    }

    function Qw() {
      tw("shaderPack:lowDroppedToClassic")
    }
    async function hw(ww, Pw) {
      var Uw;
      const Fw = null === (Uw = await Kw.shaderPackPage.preload()) || void 0 === Uw ? void 0 : Uw.listing,
        jw = (0, ow.d)();
      Fw && null !== jw && await pw.e.reportShaderPackSession(ww, {
        packId: Fw.packId,
        sourceHash: Fw.sourceHash,
        game: (0, uw.i)(Pw, Dw.z, "other"),
        playSessionId: jw,
        visitSessionId: (0, Lw.getVisitSessionId)()
      })
    }
  },
  12484: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow,
      d: () => jw,
      h: () => pw,
      i: () => uw
    });
    let Fw = Promise.resolve(),
      Dw = !1;

    function uw(ww) {
      Fw = ww, Dw = !1;
      const Pw = () => {
        Fw === ww && (Dw = !1)
      };
      ww.then(Pw, Pw)
    }

    function jw() {
      return Fw
    }

    function pw() {
      Dw = !0
    }

    function ow() {
      return Dw
    }
  },
  41758: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => jw,
      k: () => ow,
      o: () => Lw
    });
    let Fw = 0;
    const Dw = new Set;

    function uw() {
      for (const ww of [...Dw]) ww()
    }

    function jw(ww) {
      let Pw = !0;
      Fw++, 1 === Fw && uw();
      const Uw = () => {
        Pw && (Pw = !1, null === ww || void 0 === ww || ww.removeEventListener("abort", Uw), Fw--, 0 === Fw && uw())
      };
      return null !== ww && void 0 !== ww && ww.aborted ? Uw() : null === ww || void 0 === ww || ww.addEventListener("abort", Uw, {
        once: !0
      }), Uw
    }

    function pw(ww, Pw) {
      const Uw = jw(Pw);
      return ww.then(Uw, Uw), ww
    }

    function ow() {
      return Fw > 0
    }

    function Lw(ww) {
      return Dw.add(ww), () => {
        Dw.delete(ww)
      }
    }
  },
  41749: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      h: () => jw,
      j: () => ow
    });
    var Fw = Uw(41758);
    let Dw = 0;
    const uw = new Set;

    function jw(ww) {
      Dw++;
      const Pw = (0, Fw.g)(),
        Uw = () => {
          if (Pw(), Dw--, 0 === Dw)
            for (const ww of [...uw]) ww()
        };
      return ww.then(Uw, Uw), ww
    }

    function pw() {
      return Dw > 0
    }

    function ow(ww) {
      return new Promise((Pw => {
        let Uw = !1;
        const Fw = () => {
            Uw || (Uw = !0, clearTimeout(jw), uw.delete(Fw), setTimeout(Pw, 0))
          },
          jw = setTimeout(Fw, ww);
        0 !== Dw ? uw.add(Fw) : Fw()
      }))
    }
  },
  41730: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      g: () => uw
    });
    const Fw = 2;

    function Dw(ww) {
      var Pw;
      return !0 !== (null === ww || void 0 === ww ? void 0 : ww.saveData) && !/2g$/.test(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.effectiveType) && void 0 !== Pw ? Pw : "")
    }

    function uw() {
      return Dw(navigator.connection)
    }

    function jw(ww) {
      return function(ww, Pw, Uw) {
        return void 0 !== ww && Dw(ww) && "cellular" !== ww.type && (Uw || void 0 !== Pw && Pw > 0 && Pw <= Fw)
      }(navigator.connection, navigator.hardwareConcurrency, ww)
    }
  },
  9797: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      e: () => Dw
    });
    let Fw = null;

    function Dw(ww) {
      Fw = ww
    }

    function uw(ww) {
      return null !== Fw && Fw(ww)
    }
  },
  43815: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      h: () => Kw
    });
    var Fw = Uw(958),
      Dw = Uw(2506),
      uw = Uw(1555),
      jw = Uw(12439);
    const pw = [250, 500, 1e3, 2e3, 1250],
      ow = 406;

    function Lw(ww) {
      if ("object" !== typeof ww || null === ww) return !1;
      const {
        code: Pw,
        message: Uw
      } = ww, Dw = Fw.e.duplicateLobbyNameError;
      return (Pw === Dw.code || Pw === ow) && (Uw === Dw.text || Uw === Dw.text + Fw.m)
    }
    async function Kw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dw.d;
      for (let Dw = 0;; Dw++) {
        let jw;
        (0, uw.p)(Pw);
        try {
          return await ww()
        } catch (Fw) {
          if (jw = pw[Dw], void 0 === jw || !Lw(Fw)) throw Fw
        }
        await Uw(jw, Pw)
      }
    }
    const tw = new Set([Fw.e.duplicateLobbyNameError.code, Fw.e.lobbyCantBeCreated.code, Fw.e.roomDisposedEarlyError.code, Fw.e.roomDisposedLateError.code, Fw.e.serverRoomLimitReached.code]);

    function ew(ww) {
      if (Lw(ww)) return !0;
      const Pw = (0, jw.h)(ww);
      return "number" === typeof Pw && tw.has(Pw)
    }
  },
  12435: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      d: () => ow
    });
    var Fw = Uw(472);

    function Dw(ww) {
      if (!ww.startsWith("{")) return ww;
      let Pw;
      try {
        Pw = JSON.parse(ww)
      } catch {
        return ww
      }
      return function(ww) {
        if (null === (0, Fw.Pd)(ww)) return !1;
        const {
          params: Pw
        } = ww;
        return void 0 === Pw || "object" === typeof Pw && null !== Pw && Object.values(Pw).every((ww => "string" === typeof ww))
      }(Pw) ? Pw : ww
    }
    var uw = Uw(1527),
      jw = Uw(1577);

    function pw(ww) {
      return (0, uw.A)(jw.i.get().getCurrentLanguageCode(), ww.translationKey, ww.params)
    }

    function ow(ww) {
      const Pw = Dw(ww);
      return "string" === typeof Pw ? Pw : pw(Pw)
    }

    function Lw(ww) {
      const Pw = Dw(ww);
      return "string" === typeof Pw ? Pw : pw({
        translationKey: "moderation:kicked",
        params: {
          reason: pw(Pw)
        }
      })
    }
  },
  41738: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => dw,
      e: () => Hw
    });
    var Fw = Uw(810),
      Dw = Uw(166),
      uw = Uw(1060),
      jw = Uw(802),
      pw = Uw(3994),
      ow = Uw(472),
      Lw = Uw(812),
      Kw = Uw(2464),
      tw = Uw(1651),
      ew = Uw(6957),
      Qw = Uw(127),
      hw = Uw(868),
      Ew = Uw(2360),
      Zw = Uw(833),
      gw = Uw(41747),
      Ww = Uw(36),
      nw = Uw(1235),
      sw = Uw(2183),
      aw = Uw(1068),
      Aw = Uw(41358),
      lw = Uw(1784);

    function dw() {
      var ww, Pw;
      return [...null !== (ww = navigator.languages) && void 0 !== ww ? ww : [null !== (Pw = navigator.language) && void 0 !== Pw ? Pw : "none"], "En-Gb"]
    }

    function Hw(ww, Pw, Uw, Hw, qw) {
      const Mw = (0, Fw.j)(Pw) ? (0, Fw.s)(Pw) : null,
        mw = ww.isLoggedIn() && void 0 !== (0, Dw.e)(uw.o, hw.siteUsed) ? (0, aw.f)() : null,
        {
          review: fw
        } = (0, lw.e)(),
        Bw = {
          cookies: (0, Ew.getAllCookiesForGameNameWithVariation)(Pw),
          isMobile: (0, Qw.isMobile)(),
          isUsingCustomGameTexturePack: null !== Mw && qw(Mw),
          generalCookies: {
            joinDiscord: !!Ww.h.getItem("DiscordPressed"),
            newGo: ew.c,
            ...(0, sw.d)(ww.getMetricsCookies()),
            trafficCode: Hw,
            compliance: Qw.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Qw.getBrowserName)(),
            version: (0, Qw.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Qw.getPlatformType)(),
            deviceType: (0, Zw.d)()
          },
          isLoggedIn: ww.isLoggedIn(),
          lobbyName: Uw,
          languages: dw(),
          version: jw.d,
          siteUsed: hw.siteUsed,
          subsiteUsed: hw.subsiteUsed,
          playSessionId: (0, gw.k)(Pw),
          visitSessionId: (0, nw.getVisitSessionId)(),
          clientReason: Kw.m.reason,
          budgetBasis: (0, Aw.h)(),
          utcOffsetMinutes: (0, pw.h)(),
          ...null !== tw.n && {
            diagClaim: tw.n.claimId
          },
          ...null !== mw && {
            webGpuLoss: mw
          },
          ...null !== fw && {
            review: fw
          }
        };
      return null !== Mw && (0, ow.Ic)(Mw) ? (Bw.lobbyName = (0, Fw.f)(Mw, (0, Fw.q)(Pw), Uw), {
        roomName: `classic_${Lw.g}`,
        joinOptions: Bw
      }) : {
        roomName: Pw,
        joinOptions: Bw
      }
    }
  },
  12199: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => Dw
    });
    let Fw = null;

    function Dw() {
      Fw = performance.now()
    }

    function uw() {
      return Fw
    }
  },
  38527: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      e: () => uw,
      g: () => jw
    });
    var Fw = Uw(38255);
    let Dw = null;

    function uw(ww) {
      Dw = null === ww ? null : {
        ...ww
      }
    }

    function jw(ww) {
      return null === Dw ? ww : {
        horizontal: Math.min(ww.horizontal, Dw.horizontal),
        vertical: Math.min(ww.vertical, Dw.vertical)
      }
    }

    function pw(ww) {
      const [Pw, Uw] = (0, Fw.c)(ww);
      return null === Dw ? [Pw, Uw] : [Math.max(ww[0], Math.min(Pw, Dw.horizontal)), Math.max(ww[1], Math.min(Uw, Dw.vertical))]
    }
  },
  7761: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => jw,
      E: () => pw,
      G: () => Hw,
      b: () => dw,
      e: () => sw,
      h: () => Bw,
      l: () => fw,
      n: () => gw,
      o: () => Aw,
      q: () => nw,
      r: () => aw,
      s: () => qw,
      u: () => Mw,
      x: () => mw,
      y: () => Ww
    });
    var Fw = Uw(7767);
    const Dw = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let uw = Dw;

    function jw(ww) {
      uw = null !== ww && void 0 !== ww ? ww : Dw
    }

    function pw() {
      return uw
    }
    const ow = new Set,
      Lw = new Set;
    let Kw = -1;
    const tw = new Set,
      ew = new Set;
    let Qw = 0,
      hw = 0;
    const Ew = new Set,
      Zw = new Set;

    function gw(ww) {
      return ow.add(ww), () => {
        ow.delete(ww)
      }
    }

    function Ww(ww, Pw) {
      for (const Fw of ow) try {
        Fw(ww)
      } catch (Uw) {
        Pw(Uw)
      }
    }

    function nw(ww) {
      return Lw.add(ww), () => {
        Lw.delete(ww)
      }
    }

    function sw(ww, Pw) {
      const Uw = Kw < 0 ? 0 : ww - Kw;
      Kw = ww;
      for (const Dw of Lw) try {
        Dw(Uw)
      } catch (Fw) {
        Pw(Fw)
      }
    }

    function aw(ww) {
      return tw.add(ww), () => {
        tw.delete(ww)
      }
    }

    function Aw(ww) {
      return ew.add(ww), () => {
        ew.delete(ww)
      }
    }
    let lw = 0;

    function dw(ww) {
      lw += ww
    }

    function Hw() {
      const ww = lw;
      return lw = 0, ww
    }

    function qw(ww) {
      return Ew.add(ww), () => {
        Ew.delete(ww)
      }
    }

    function Mw(ww) {
      return Zw.add(ww), () => {
        Zw.delete(ww)
      }
    }

    function mw() {
      Qw = 0, hw = 0, Kw = -1
    }

    function fw(ww, Pw) {
      if ("paced" === ww) return hw += Pw, null;
      if ("drawn" !== ww && "skipped" !== ww) return null;
      const Uw = Pw + hw;
      return hw = 0, Uw
    }

    function Bw(ww, Pw, Uw, Dw) {
      const uw = (0, Fw.k)(Pw),
        jw = ww > 0 ? performance.now() : 0;
      for (let Fw = 0; Fw < ww; Fw++)
        for (const ww of Ew) try {
          ww()
        } catch (pw) {
          Dw(pw)
        }
      if (ww > 0 && dw(performance.now() - jw), null !== Uw) {
        for (const ww of tw) try {
          ww(Uw)
        } catch (pw) {
          Dw(pw)
        }
        Qw += Uw
      }
      if ("drawn" === Pw) {
        const ww = Qw;
        Qw = 0;
        for (const Pw of ew) try {
          Pw(ww)
        } catch (pw) {
          Dw(pw)
        }
      }
      for (const Fw of Zw) try {
        Fw(ww, uw)
      } catch (pw) {
        Dw(pw)
      }
    }
  },
  43725: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(43727),
      Dw = Uw(42097);

    function uw(ww) {
      return {
        current: () => ww,
        watch: () => () => {}
      }
    }

    function jw() {}
    const pw = Object.freeze([0, 0, 0]),
      ow = {
        states: {
          health: uw({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: uw({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: uw({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: uw({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: uw({}),
          creativeVisibility: uw({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: uw(null),
          heldItemAim: uw({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: uw(!1),
          gliderBoostFuel: uw(0),
          flight: uw({
            canFly: !1,
            flying: !1
          }),
          crafting: uw({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: uw({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: uw({}),
          fullInventory: uw(!1),
          crosshairTarget: uw({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: uw(!0),
          freeCamera: uw({
            allowed: !1,
            movesFly: !1
          }),
          replay: uw(null),
          replayEdits: uw(null),
          replayRecorder: uw(Dw.e),
          replayVideoExporting: uw(!1)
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
          selectHotbarSlot: jw,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: jw,
          setInventoryOpen: jw,
          changeIronChestPasskey: jw,
          dragReplayCamera: jw,
          applyTemporaryThirdPerson: jw,
          holdEmoteWheel: jw,
          recordFlyingMiddleText: jw,
          focusCrafting: jw,
          craftRecipe: () => ({
            kj: 0,
            gK: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: jw,
          setShopOpen: jw,
          buyShopItem: jw,
          saveBedwarsQuickBuy: jw,
          lobbyManage: jw,
          sendChatMessage: () => !1,
          ignorePlayer: jw,
          reportPlayer: jw,
          reportWorldCodeChat: jw,
          requestDiscordReportKey: jw,
          reportLobbyOrGame: jw,
          playEmote: jw,
          updateMyCosmetic: jw,
          writeOnBoard: jw,
          writeBook: jw,
          writeNameTag: jw,
          setCustomLobbyBlock: jw,
          openIronChest: jw,
          sendCodeCollab: jw,
          clickCodeBlock: jw,
          bindCustomButtonKeys: jw,
          pressCustomButton: jw,
          moveReplayFreecam: jw,
          holdReplayFreecamVertical: jw,
          respawn: jw,
          wakeUp: jw,
          requestLeaderboard: jw,
          completeTask: jw,
          setServerCookie: jw,
          achievementRequest: jw,
          answerUiRequest: jw,
          chooseRewardedAd: jw,
          setCameraZoom: jw,
          setFreeCameraMovesFly: jw,
          setBlockHighlight: jw,
          setCrosshairInteractPrompt: jw,
          setLookSensitivity: jw,
          replayAction: jw,
          setReplayPlaying: jw,
          seekReplay: jw,
          setReplayCameraMode: jw,
          syncReplayCameraMode: jw,
          setReplayCameraKeyframe: jw,
          moveReplayCameraKeyframe: jw,
          deleteReplayCameraKeyframes: jw,
          setReplayPlaybackMark: jw,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: jw,
          exportReplayVideo: jw,
          toggleRecording: jw,
          saveClip: jw,
          setRecorderPrefs: jw,
          setReplayViewerOpen: jw
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Fw.d,
          worldCodeAiGameState: () => Fw.e
        },
        lookups: {
          localPos: () => pw,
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
  42130: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      g: () => uw
    });
    var Fw = Uw(41311);
    let Dw = null;

    function uw(ww) {
      Dw = ww
    }

    function jw() {
      const ww = Dw;
      if (void 0 === (null === ww || void 0 === ww ? void 0 : ww.rT)) return null;
      if ((0, Fw.l)(ww)) return !1;
      try {
        return ww.rT()
      } catch (Pw) {
        return (0, Fw.n)(ww, Pw), !1
      }
    }
  },
  7800: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      f: () => uw,
      i: () => jw,
      m: () => Fw,
      p: () => pw
    });
    const Fw = {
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
      Dw = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      uw = {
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
      jw = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      pw = [16]
  },
  43733: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      d: () => uw,
      e: () => Dw
    });
    let Fw = null;

    function Dw(ww) {
      Fw = ww
    }

    function uw(ww) {
      Fw === ww && (Fw = null)
    }

    function jw() {
      var ww;
      null === (ww = Fw) || void 0 === ww || ww()
    }
  },
  43583: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(4302),
      Dw = Uw(4308);

    function uw() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function jw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uw;
      (0, Dw.k)(Fw.k.PointerLock, Fw.m.Releasing, 0, 0, 0), ww()
    }
  },
  41976: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Qw,
      d: () => ew,
      g: () => Ew,
      j: () => sw,
      k: () => tw
    });
    var Fw = Uw(18),
      Dw = Uw(4302),
      uw = Uw(4308),
      jw = Uw(4311),
      pw = Uw(4447),
      ow = Uw(25);
    let Lw = !1;
    const Kw = [0, 0];

    function tw(ww, Pw) {
      if (Lw = 0 !== ww || 0 !== Pw, (0, jw.b)() && Lw) return !1;
      const Uw = (0, uw.k)(Dw.k.Joystick, 0, ww, Pw, 0);
      return Uw && (Kw[0] = ww, Kw[1] = Pw), Uw
    }

    function ew() {
      return Lw
    }
    const Qw = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function hw(ww) {
      return ww.classList.contains("TouchKeyHit") && Zw() ? null : ww.firstElementChild
    }

    function Ew(ww) {
      return ww.classList.contains("TouchKeyHit") && !ww.classList.contains("CanvasZone") ? {
        whole: !Zw(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: gw(hw(ww))
      }
    }

    function Zw() {
      return document.documentElement.classList.contains(pw.m)
    }

    function gw(ww) {
      return !(ww instanceof HTMLElement) || ww.offsetWidth <= 0 || ww.offsetHeight <= 0 ? null : {
        width: ww.offsetWidth,
        height: ww.offsetHeight
      }
    }

    function Ww(ww, Pw) {
      const Uw = ww => Math.min(65535, Math.round(4 * ww));
      return (Uw(ww) | Uw(Pw) << 16) >>> 0
    }

    function nw(ww) {
      return {
        x: ww.left + ww.width / 2,
        y: ww.top + ww.height / 2,
        radius: Math.min(ww.width, ww.height) / 2
      }
    }
    const sw = new class {
      constructor(ww) {
        this.write = ww, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Pw ? this.elements.set(ww, {
          element: Pw,
          hidden: Uw
        }) : this.elements.delete(ww), this.measureOne(ww)
      }
      measure() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ww.left, this.canvasTop = ww.top;
        for (const Pw of this.elements.keys()) this.measureOne(Pw)
      }
      hitZone(ww, Pw) {
        let Uw = null,
          Fw = 1;
        for (const Dw of this.elements.keys()) {
          const uw = this.shown(Dw);
          if (!uw) continue;
          const {
            rect: jw,
            element: pw
          } = uw, ow = nw(jw), Lw = Math.max(0, jw.width / 2 - ow.radius), Kw = Math.max(0, jw.height / 2 - ow.radius), tw = Math.max(0, Math.abs(ww - ow.x) - Lw), ew = Math.max(0, Math.abs(Pw - ow.y) - Kw), Qw = pw.firstElementChild;
          let Ew = Math.hypot(tw, ew) / ow.radius;
          const Zw = gw(hw(pw));
          Zw && (Ew = Math.min(Ew, Math.max(2 * Math.abs(ww - ow.x) / Zw.width, 2 * Math.abs(Pw - ow.y) / Zw.height))), Ew < Fw && (Uw = {
            code: Dw,
            element: pw,
            key: Qw,
            ...ow
          }, Fw = Ew)
        }
        return Uw
      }
      measureOne(ww) {
        const Pw = this.shown(ww);
        if (!Pw) return void this.write(Dw.k.TouchZone, ww, 0, 0, 0);
        const {
          rect: Uw,
          element: Fw
        } = Pw, uw = nw(Uw);
        this.write(Dw.k.TouchZone, ww, uw.x - this.canvasLeft, uw.y - this.canvasTop, Ww(Uw.width, Uw.height));
        const jw = gw(hw(Fw));
        this.write(Dw.k.TouchZone, 256 | ww, 0, 0, jw ? Ww(jw.width, jw.height) : 0)
      }
      shown(ww) {
        const Pw = this.elements.get(ww),
          Uw = Fw.d.get("worldPanelHud");
        if (!Pw || Pw.hidden || "none" === Uw) return null;
        const Dw = Pw.element.getBoundingClientRect();
        return Dw.width <= 0 || Dw.height <= 0 ? null : {
          rect: Dw,
          element: Pw.element
        }
      }
    }(uw.k);
    (0, ow.o)(pw.f, (() => {
      sw.measure()
    }))
  },
  7651: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      c: () => jw,
      f: () => Lw
    });
    var Fw = Uw(4302),
      Dw = Uw(4308);
    const uw = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function jw(ww) {
      return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !uw.has(ww.type))
    }

    function pw(ww) {
      let Pw = null;
      const Uw = Uw => {
          const Dw = jw(Uw);
          Dw !== Pw && (Pw = Dw, ww(Fw.k.UiCapture, Fw.z.Keyboard, 0, 0, Dw ? Fw.z.Keyboard : 0))
        },
        Dw = ww => {
          Uw(ww.target)
        },
        uw = ww => {
          Uw(ww.relatedTarget)
        },
        pw = () => {
          Uw(document.activeElement)
        },
        ow = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Dw, ow), document.addEventListener("focusout", uw, ow), document.addEventListener("keydown", pw, ow), Uw(document.activeElement), () => {
        document.removeEventListener("focusin", Dw, ow), document.removeEventListener("focusout", uw, ow), document.removeEventListener("keydown", pw, ow)
      }
    }
    const ow = new Map;

    function Lw(ww, Pw) {
      var Uw;
      let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ow.set(Fw, (null !== (Uw = ow.get(Fw)) && void 0 !== Uw ? Uw : 0) & ~ww | Pw & ww);
      let uw = 0;
      for (const Dw of ow.values()) uw |= Dw;
      return (0, Dw.r)(ww, uw & ww)
    }
  },
  43824: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => gw,
      e: () => Ww
    });
    var Fw = Uw(43830),
      Dw = Uw(2331),
      uw = Uw(958),
      jw = Uw(2308),
      pw = Uw(2456),
      ow = Uw(1538),
      Lw = Uw(868),
      Kw = Uw(1462);
    async function tw(ww, Pw) {
      const {
        "3PSIDMCPP": Uw
      } = await (0, Kw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}/index/app-attestation`, Pw, {
        retries: 0
      }, ww.getMetricsCookies());
      ww.setAppAttestedAuthJwt(Uw)
    }
    async function ew(ww) {
      if ("mobileAndroid" === Lw.siteUsed && await async function(ww) {
          try {
            return await tw(ww, {
              trafficCode: await ww.getTrafficCode()
            }), !0
          } catch (Pw) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Pw), !1
          }
        }(ww)) return !0;
      try {
        const {
          token: Pw
        } = await (0, pw.d)();
        return await tw(ww, {
          appCheckToken: Pw
        }), !0
      } catch (Pw) {
        return Pw instanceof Dw.d && "failed" === Pw.code ? (console.warn("The app couldn't get an App Check token:", Pw), ww.markAppAttestationTried()) : console.error("Failed to attest the app:", Pw), !1
      }
    }
    async function Qw(ww, Pw) {
      return function(ww) {
        return "object" === typeof ww && null !== ww && ww.code === uw.e.VpnIp.code
      }(Pw) && function(ww) {
        return jw.appBridge.supports("appCheck") && ww.isLoggedIn() && !ww.hasTriedAppAttestation()
      }(ww) && await ew(ww)
    }
    var hw = Uw(41738),
      Ew = Uw(41293),
      Zw = Uw(41472);
    const gw = Fw.b.timeForPlayerToConnect - 1e4;
    async function Ww(ww, Pw, Uw, Fw) {
      let Dw;
      try {
        Dw = await ww.getTrafficCode()
      } catch (Kw) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Kw), new Zw.x(Kw)
      }
      const {
        gameNameWithVariation: uw,
        lobbyName: jw
      } = Pw, pw = () => {
        const Pw = (0, hw.e)(ww, uw, jw, Dw, (ww => {
          var Pw;
          return null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.isUsingCustomGameTexturePack(ww)) && void 0 !== Pw && Pw
        }));
        Pw.joinOptions.wasmClient = !0;
        const pw = (0, Ew.H)();
        return null !== pw && (Pw.joinOptions.renderBackend = pw), Pw.joinOptions.joinAdHold = Fw, Pw
      }, {
        roomName: ow,
        joinOptions: Lw
      } = pw();
      return {
        endpoint: Pw.endpoint,
        roomName: ow,
        joinOptions: Lw,
        session: {
          gameNameWithVariation: uw,
          lobbyName: jw,
          playerDbId: ww.whamm
        },
        optionsAfterRefusal: async Pw => await Qw(ww, Pw) ? pw().joinOptions : null
      }
    }
  },
  43983: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => hw,
      i: () => ew,
      j: () => tw,
      k: () => Qw
    });
    var Fw = Uw(5962),
      Dw = Uw(38527),
      uw = Uw(5945),
      jw = Uw(43885),
      pw = Uw(41525);
    let ow = null,
      Lw = null,
      Kw = null;

    function tw(ww) {
      ow = ww, Lw = null
    }

    function ew() {
      var ww, Pw;
      return null !== (ww = null === (Pw = ow) || void 0 === Pw ? void 0 : Pw.footprint()) && void 0 !== ww ? ww : null
    }

    function Qw() {
      var ww;
      ow = null, Lw = null, null === (ww = Kw) || void 0 === ww || ww.sessionStopped()
    }

    function hw() {
      return Kw ??= new pw.c((0, uw.h)(), {
        gc: () => {
          const ww = (0, Fw.b)();
          return null === ww ? null : {
            full30s: ww.fullGcs30s(),
            high: null !== ww.highEpisode()
          }
        },
        resetBaseline: () => {
          Lw = null
        },
        markBaseline: () => {
          Lw ??= ew()
        },
        headroomBytes: () => {
          const ww = ew();
          return null === ww || null === Lw ? null : Lw + (0, uw.g)() - ww
        },
        sheds: () => {
          var ww, Pw;
          return null !== (ww = null === (Pw = ow) || void 0 === Pw ? void 0 : Pw.sheds()) && void 0 !== ww ? ww : 0
        },
        reachable: Dw.g
      }, {
        now: () => performance.now(),
        after: (ww, Pw) => {
          const Uw = setTimeout(Pw, ww);
          return () => {
            clearTimeout(Uw)
          }
        }
      }, (() => {
        const ww = (0, jw.d)();
        null !== ww && (0, jw.j)(ww)
      }), (ww => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ww}`)
      })), Kw
    }
  },
  8017: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return jw(ww, Pw)
    }

    function Dw(ww, Pw) {
      return jw(uw(ww), uw(Pw))
    }

    function uw(ww) {
      var Pw, Uw, Fw, Dw, uw;
      return {
        textureOverrides: null !== (Pw = ww.textureOverrides) && void 0 !== Pw ? Pw : {},
        modelOverrides: null !== (Uw = ww.modelOverrides) && void 0 !== Uw ? Uw : {},
        skyBoxes: null !== (Fw = ww.skyBoxes) && void 0 !== Fw ? Fw : {},
        customCss: null !== (Dw = ww.customCss) && void 0 !== Dw ? Dw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (uw = ww.animations) && void 0 !== uw ? uw : {}
      }
    }

    function jw(ww, Pw) {
      if (ww === Pw) return !0;
      if ("object" !== typeof ww || "object" !== typeof Pw || null === ww || null === Pw || Array.isArray(ww) !== Array.isArray(Pw)) return !1;
      const Uw = ww,
        Fw = Pw,
        Dw = Object.keys(Uw);
      return Dw.length === Object.keys(Fw).length && Dw.every((ww => Object.prototype.hasOwnProperty.call(Fw, ww) && jw(Uw[ww], Fw[ww])))
    }
    Uw.d(Pw, {
      c: () => Dw,
      f: () => Fw
    })
  },
  43877: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Aw,
      e: () => sw,
      g: () => Ew,
      k: () => hw
    });
    var Fw = Uw(2506),
      Dw = Uw(1555),
      uw = Uw(43815),
      jw = Uw(9423),
      pw = Uw(41487),
      ow = Uw(41472);
    const Lw = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Kw = 3,
      tw = [500, 1500];

    function ew(ww) {
      const Pw = new URL(ww);
      return {
        secure: "https:" === Pw.protocol || "wss:" === Pw.protocol,
        host: Pw.host,
        pathname: Pw.pathname.replace(/\/+$/, ""),
        search: Pw.searchParams.toString()
      }
    }

    function Qw(ww, Pw, Uw) {
      const {
        secure: Fw,
        host: Dw,
        pathname: uw,
        search: jw
      } = ew(ww);
      return `${Fw?"https":"http"}://${Dw}${uw}/matchmake/${Pw}/${encodeURIComponent(Uw)}${jw?`?${jw}`:""}`
    }

    function hw(ww, Pw) {
      var Uw;
      const Fw = null !== (Uw = Pw.protocol) && void 0 !== Uw ? Uw : "ws";
      if ("ws" !== Fw) throw new Error(`seat reservation asks for the ${Fw} transport`);
      const {
        secure: Dw,
        host: uw,
        pathname: jw,
        search: pw
      } = ew(ww), ow = new URLSearchParams(pw);
      ow.append("sessionId", Pw.sessionId), Pw.reconnectionToken && ow.append("reconnectionToken", Pw.reconnectionToken);
      return `${Dw?"wss":"ws"}://${Pw.room.publicAddress||`${uw}${jw}`}/${Pw.room.processId}/${Pw.room.roomId}?${ow.toString()}`
    }
    async function Ew(ww, Pw, Uw) {
      var pw;
      let Lw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ew = null !== (pw = Lw.sleep) && void 0 !== pw ? pw : Fw.d,
        hw = new Dw.e(Lw.signal),
        Ew = new jw.c((() => {
          (0, Dw.k)(hw.controller, new jw.g("seat"))
        })),
        {
          signal: nw
        } = hw;
      try {
        const Fw = await (0, uw.h)((() => async function(ww, Pw, Uw, Fw) {
          var uw;
          const {
            signal: jw,
            sleep: pw
          } = Fw, Lw = Qw(ww, "joinOrCreate", Pw), ew = JSON.stringify(Uw);
          let hw = null;
          for (let Qw = 0; Qw < Kw; Qw++) {
            var Ew;
            if (Qw > 0) await pw(null !== (Ew = tw[Qw - 1]) && void 0 !== Ew ? Ew : 1500, jw);
            let ww;
            (0, Dw.p)(jw);
            try {
              ww = await gw(Lw, ew, Fw)
            } catch (nw) {
              (0, Dw.p)(jw), hw = Zw(nw);
              continue
            }
            const {
              response: Pw,
              answer: Uw,
              refusal: uw,
              lost: Kw
            } = ww;
            if (null === Kw) {
              if (null !== uw) throw Ww(uw, Uw);
              if (Pw.ok && null !== Uw && lw(Uw)) return Uw;
              hw = new ow.v(`seat request answered HTTP ${Pw.status}${null===Uw?" without JSON":" without a seat"}`, !1, void 0, Pw.status)
            } else hw = Zw(Kw.error)
          }
          throw null !== (uw = hw) && void 0 !== uw ? uw : new ow.v("seat request made no attempt", !1)
        }(ww, Pw, Uw, {
          ...Lw,
          signal: nw,
          sleep: ew
        })), nw, ew);
        return Ew.answered(), Fw
      } finally {
        Ew.stop(), hw.unfollow()
      }
    }

    function Zw(ww) {
      return new ow.v(ww instanceof Error ? ww.message : String(ww), !0, ww)
    }
    async function gw(ww, Pw, Uw) {
      var Fw;
      const {
        signal: uw
      } = Uw, jw = null !== (Fw = Uw.fetch) && void 0 !== Fw ? Fw : fetch, pw = await jw(ww, {
        method: "POST",
        headers: {
          ...Lw,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Pw,
        credentials: "include",
        signal: uw
      }), {
        answer: ow,
        lost: Kw
      } = await async function(ww) {
        try {
          const Pw = await ww.json();
          return {
            answer: "object" === typeof Pw && null !== Pw ? Pw : null,
            lost: null
          }
        } catch (Pw) {
          return {
            answer: null,
            lost: Pw instanceof SyntaxError ? null : {
              error: Pw
            }
          }
        }
      }(pw), tw = null !== ow && "string" === typeof ow.error ? ow.error : null;
      var ew;
      null !== tw && (null === (ew = Uw.onRefusal) || void 0 === ew || ew.call(Uw));
      return (0, Dw.p)(uw), {
        response: pw,
        answer: ow,
        refusal: tw,
        lost: Kw
      }
    }

    function Ww(ww, Pw) {
      return new ow.o(ww, "number" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.code) ? Pw.code : 0, (0, pw.l)(ww).text)
    }
    class nw extends Error {
      constructor(ww, Pw) {
        super(ww), this.code = Pw, this.name = "SeatHttpError"
      }
    }
    async function sw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Dw,
        answer: uw,
        refusal: jw,
        lost: pw
      } = await gw(Qw(ww, "reconnect", Pw), JSON.stringify({
        reconnectionToken: Uw
      }), Fw);
      if (null !== pw) throw pw.error;
      if (!Dw.ok) {
        const ww = null !== uw && "number" === typeof uw.code && 0 !== uw.code ? uw.code : Dw.status;
        throw new nw(`the seat's reconnect was refused: ${null!==jw&&void 0!==jw?jw:`HTTP ${Dw.status}`}`, ww)
      }
      if (null !== jw) throw Ww(jw, uw);
      if (null === uw || !lw(uw)) throw new Error("the seat's reconnect answered " + (null === uw ? "without JSON" : "without a seat"));
      return {
        ...uw,
        reconnectionToken: Uw
      }
    }
    const aw = 10;

    function Aw(ww) {
      if (ww.byteLength < 2 || ww[0] !== aw) return null;
      const Pw = 2 + ww[1];
      return Pw > ww.byteLength ? null : (new TextDecoder).decode(ww.subarray(2, Pw))
    }

    function lw(ww) {
      const Pw = ww.room;
      return "string" === typeof ww.sessionId && "object" === typeof Pw && null !== Pw && "string" === typeof Pw.roomId && "string" === typeof Pw.processId && "string" === typeof Pw.name
    }
  },
  8012: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => pw
    });
    var Fw = Uw(3040),
      Dw = Uw(8017);
    let uw = null;

    function jw(ww) {
      uw = {
        pack: ww.metaData.id === Fw.c ? null : ww
      }
    }

    function pw(ww) {
      return !(null === uw || !(0, Dw.f)(uw.pack, ww)) && (uw = null, !0)
    }
  },
  41169: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw
    });
    const Fw = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38204: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      e: () => Fw
    });
    const Fw = "bloxd-wasm-joined",
      Dw = "bloxd-wasm-first-view"
  },
  43802: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      followPageUiPack: () => bQ,
      loadGameAheadOfCode: () => ft,
      packForGame: () => NQ,
      playWasmGame: () => eh,
      prefetchWasmPreviews: () => nt,
      setGamePackConfirm: () => ye,
      startWasmPlay: () => Dh,
      startWasmPreviews: () => Wt
    });
    var Fw = Uw(958),
      Dw = Uw(1573),
      uw = Uw(776),
      jw = Uw(43805),
      pw = Uw(2629),
      ow = Uw(25),
      Lw = Uw(6947),
      Kw = Uw(7312),
      tw = Uw(1768),
      ew = Uw(2337),
      Qw = Uw(1784),
      hw = Uw(39064),
      Ew = Uw(1644),
      Zw = Uw(12484),
      gw = Uw(943),
      Ww = Uw(1647),
      nw = Uw(5834),
      sw = Uw(2489),
      aw = Uw(5863);
    let Aw = null,
      lw = null,
      dw = null,
      Hw = !1,
      qw = "previews",
      Mw = null,
      mw = !1,
      fw = 0,
      Bw = null,
      zw = 0;

    function Yw(ww) {
      qw = ww
    }

    function Sw(ww) {
      var Pw;
      const Uw = ww instanceof Error ? ww.name : null;
      return null !== (Pw = gw.g.find((ww => ww === Uw))) && void 0 !== Pw ? Pw : "other"
    }

    function iw() {
      Aw ??= performance.now()
    }

    function kw() {
      xw(null === Mw || "ok" === Mw ? "stopped" : Mw)
    }

    function xw(ww) {
      var Pw;
      const Uw = Bw;
      if (null === Uw) return;
      Bw = null;
      const Fw = performance.now();
      (0, Ww.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (Pw = lw) && void 0 !== Pw ? Pw : Uw) - Uw)),
        bootMs: Math.round(Fw - Uw),
        recycles: fw
      }, {
        outcome: ww,
        deviceMemory: (0, nw.i)()
      })
    }

    function Gw(ww) {
      lw ??= performance.now(), Mw = ww, zw > 0 && vw()
    }

    function vw() {
      null !== lw && null !== Mw && (0, Ew.O)("wasm_loaded", lw, `${Mw}:${(0,nw.i)()}`)
    }
    const Cw = {
      ready: () => {
        sw.b.markAdmissionAwaited()
      },
      adEnded: () => {
        sw.b.markJoinAdEnded()
      },
      admitted: () => {
        sw.b.markAdmitted()
      }
    };
    var yw = Uw(43811),
      Rw = Uw(459),
      Ow = Uw(868),
      Tw = Uw(36);
    var Jw = Uw(41747),
      Vw = Uw(1998),
      rw = Uw(43815),
      Iw = Uw(12439),
      Xw = Uw(9423),
      Nw = Uw(42466),
      bw = Uw(7761),
      wP = Uw(41463),
      PP = Uw(43725),
      UP = Uw(43668);
    const FP = {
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

    function DP(ww) {
      const Pw = {
        ...PP.b[ww]
      };
      for (const Uw of Object.keys(FP[ww])) delete Pw[Uw];
      return Pw
    }

    function uP() {
      var ww, Pw;
      return null === (ww = null === (Pw = (0, wP.k)()) || void 0 === Pw ? void 0 : Pw.localPlayerAlive()) || void 0 === ww || ww
    }

    function jP() {
      var ww, Pw;
      return null !== (ww = null === (Pw = (0, wP.k)()) || void 0 === Pw ? void 0 : Pw.localDeaths()) && void 0 !== ww ? ww : null
    }
    const pP = {
        current: uP,
        watch: ww => {
          let Pw = uP(),
            Uw = jP();
          return (0, bw.s)((() => {
            const Fw = uP(),
              Dw = jP(),
              uw = null !== Dw && null !== Uw && Dw !== Uw;
            Uw = Dw, uw ? (Pw || ww(!0), ww(!1), Fw && ww(!0), Pw = Fw) : Fw !== Pw && (Pw = Fw, ww(Fw))
          }))
        }
      },
      oP = {
        states: {
          ...DP("states"),
          localPlayerAlive: pP
        },
        events: {
          ...DP("events"),
          localPlayerAliveSet: {
            watch: pP.watch
          }
        },
        commands: {
          ...DP("commands"),
          respawn: () => {
            var ww;
            null === (ww = (0, wP.k)()) || void 0 === ww || ww.respawn()
          },
          playEmote: ww => {
            var Pw;
            null === (Pw = (0, wP.k)()) || void 0 === Pw || Pw.send(UP.b.PlayEmote, (0, UP.G)({
              Sp: ww
            }))
          },
          applyTemporaryThirdPerson: ww => {
            var Pw;
            let {
              durationMs: Uw
            } = ww;
            null === (Pw = (0, wP.k)()) || void 0 === Pw || Pw.thirdPersonFor(Uw)
          },
          bindCustomButtonKeys: ww => {
            var Pw;
            null === (Pw = (0, wP.k)()) || void 0 === Pw || Pw.bindCustomButtonKeys(ww)
          },
          pressCustomButton: ww => {
            var Pw;
            let {
              id: Uw,
              down: Fw
            } = ww;
            null === (Pw = (0, wP.k)()) || void 0 === Pw || Pw.pressCustomButton(Uw, Fw)
          },
          setLookSensitivity: () => {},
          wakeUp: ww => {
            const Pw = (0, UP.R)({
                jK: ww
              }),
              Uw = () => {
                const ww = (0, wP.k)();
                return !(null !== ww && void 0 !== ww && ww.isSessionLive) || ww.send(UP.b.StopSleeping, Pw)
              };
            if (!Uw()) {
              const ww = (0, bw.s)((() => {
                Uw() && ww()
              }))
            }
          },
          setCameraZoom: ww => {
            var Pw;
            null === (Pw = (0, wP.k)()) || void 0 === Pw || Pw.setCameraZoom(ww)
          }
        },
        queries: DP("queries"),
        lookups: {
          ...DP("lookups"),
          cameraZoom: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = (0, wP.k)()) || void 0 === Pw ? void 0 : Pw.cameraZoom()) && void 0 !== ww ? ww : 0
          }
        }
      };
    var LP = Uw(41487),
      KP = Uw(7250),
      tP = Uw(41472),
      eP = Uw(41478),
      QP = Uw(43824),
      hP = Uw(1580),
      EP = Uw(142),
      ZP = Uw(6957),
      gP = Uw(3426),
      WP = Uw(1502);
    const nP = {
      pp: () => (0, hP.e)(),
      inbuiltOverwritten: () => ZP.d,
      reflectApplyHit: () => WP.b,
      definerHit: () => EP.currentUrl.c,
      emitReplaced: () => (0, ow.e)(),
      confirmMesh: () => (0, gP.e)(),
      confirmMeshHitStack: () => (0, gP.f)()
    };
    var sP = Uw(41494),
      aP = Uw(43835);
    var AP = Uw(18),
      lP = Uw(2634),
      dP = Uw(2597),
      HP = Uw(2687),
      qP = Uw(1527),
      MP = Uw(1577),
      mP = Uw(41261);

    function fP() {
      return MP.i.get().getCurrentLanguageCode()
    }

    function BP(ww) {
      const Pw = () => {
        ww({
          translate: (ww, Pw) => (0, qP.y)(fP(), ww, Pw),
          keyBindingText: ww => {
            const Pw = (0, dP.w)(ww, AP.d.get("isTouchScreen"));
            return null !== Pw ? (0, qP.A)(fP(), Pw.translationKey, Pw.params) : (0, dP.o)((0, dP.s)(ww))
          },
          socialBadge: HP.h,
          hiddenNames: lP.b.shown,
          loadsFontRest: (0, mP.c)(fP())
        })
      };
      let Uw = !1;
      const Fw = () => {
        const ww = fP();
        (0, qP.p)(ww).then((() => {
          Uw || ww !== fP() || Pw()
        }))
      };
      let Dw = (0, HP.k)();
      Pw(), Fw();
      const uw = [(0, MP.j)((() => {
        Pw(), Fw()
      })), (0, ow.o)("customBindingsChanged", Pw), (0, ow.o)("appManagerUpdated|isTouchScreen", Pw), (0, HP.c)((() => {
        const ww = (0, HP.k)();
        ww !== Dw && (Dw = ww, Pw())
      })), lP.b.subscribe(Pw)];
      return () => {
        Uw = !0;
        for (const ww of uw) ww()
      }
    }
    var zP = Uw(1536),
      YP = Uw(43583),
      SP = Uw(41555);
    const iP = {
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
      wasmScreens: zP.wasmScreens
    };
    let kP = null;

    function xP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === kP ? function(ww) {
        var Pw, Uw;
        let Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Dw, uw] = ww.split(":"), jw = null !== (Pw = null === (Uw = iP[Dw]) || void 0 === Uw ? void 0 : Uw[uw]) && void 0 !== Pw ? Pw : ww;
        return jw.replace(/\{\{(\w+)\}\}/g, ((ww, Pw) => {
          var Uw;
          return null !== (Uw = Fw[Pw]) && void 0 !== Uw ? Uw : ww
        }))
      }(ww, Pw) : kP(ww, Pw)
    }

    function GP(ww, Pw) {
      (0, YP.e)();
      const Uw = document.createElement("div");
      Uw.setAttribute("role", "alertdialog"), Uw.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Fw = document.createElement("div");
      Fw.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Dw = document.createElement("h2");
      Dw.textContent = xP(ww.title);
      const uw = document.createElement("p");
      if (uw.textContent = xP(ww.help, ww.helpValues), uw.style.whiteSpace = "pre-line", Fw.append(Dw, uw), ww.discordLink) {
        const ww = document.createElement("a");
        ww.href = SP.b, ww.target = "_blank", ww.rel = "noreferrer", ww.style.color = "#8ab4ff", ww.textContent = xP("wasmScreens:reportOnDiscord"), Fw.append(ww)
      }
      const jw = document.createElement("div");
      return jw.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Fw.append(jw), Uw.append(Fw), document.body.append(Uw), new Promise((Fw => {
        const Dw = ww => {
            null === Pw || void 0 === Pw || Pw.removeEventListener("abort", uw), Uw.remove(), Fw(ww)
          },
          uw = () => {
            Dw(!1)
          };
        null === Pw || void 0 === Pw || Pw.addEventListener("abort", uw, {
          once: !0
        });
        const pw = (ww, Pw) => {
          const Uw = document.createElement("button");
          Uw.textContent = xP(ww), Uw.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Uw.addEventListener("click", (() => {
            Dw(Pw)
          })), jw.append(Uw)
        };
        null !== ww.cancel && pw(ww.cancel, !1), pw(ww.confirm, !0)
      }))
    }
    var vP = Uw(12435),
      CP = Uw(802),
      yP = Uw(810),
      RP = Uw(2658),
      OP = Uw(3392),
      cP = Uw(43794),
      TP = Uw(3395);
    const JP = ["none", "idle", "now"];

    function VP() {
      const ww = () => (0, OP.x)();
      return {
        memoryBytes: () => (0, OP.r)().buffer.byteLength,
        reserveUpFront: Pw => ww().se(Pw),
        reserveAhead: Pw => ww().ne(Pw),
        setCeiling: Pw => {
          ww().ae(Pw)
        },
        lowWater: () => JP[ww().ge()] ?? "none",
        stats: () => function(ww) {
          const Pw = new Uint32Array((0, OP.r)().buffer, ww, 17),
            Uw = ww => Pw[ww] ?? 0,
            Fw = ww => ({
              upFront: Uw(ww),
              ahead: Uw(ww + 1),
              onDemandInFrame: Uw(ww + 2),
              onDemand: Uw(ww + 3)
            });
          return {
            memoryBytes: Uw(0),
            initialBytes: Uw(1),
            liveBytes: Uw(2),
            peakLiveBytes: Uw(3),
            headroomBytes: Uw(4),
            unusedBytes: Uw(5),
            ceilingBytes: Uw(6),
            reservesRefused: Uw(7),
            grows: Fw(8),
            grownBytes: Fw(12),
            allocationsRefused: Uw(16)
          }
        }(ww().Ae()),
        takeBallast: () => ww().le(),
        takePressure: () => ww().de()
      }
    }
    var rP = Uw(7592);
    var IP = Uw(43745),
      XP = Uw(1651),
      NP = Uw(2464),
      bP = Uw(1659),
      wU = Uw(5890),
      PU = Uw(2654),
      UU = Uw(3435),
      FU = Uw(41749),
      DU = Uw(41758),
      uU = Uw(849);
    var jU = Uw(6179);
    let pU = null;
    var oU = Uw(1538),
      LU = Uw(1555),
      KU = Uw(2506),
      tU = Uw(6829),
      eU = Uw(6922),
      QU = Uw(6364),
      hU = Uw(72),
      EU = Uw(1051),
      ZU = Uw(2472),
      gU = Uw(1045),
      WU = Uw(12199),
      nU = Uw(1037),
      sU = Uw(43840),
      aU = Uw(7767),
      AU = Uw(42130),
      lU = Uw(6851);
    const dU = "webGpuHiddenKillRetry",
      HU = 144e5;
    var qU = Uw(43848);

    function MU(ww) {
      let {
        surface: Pw,
        backend: Uw
      } = ww;
      const Fw = (Dw = Pw.width, uw = Pw.height, Math.max(0, Dw) * Math.max(0, uw) * 8);
      var Dw, uw;
      if ("webgl" !== Uw && "webgl1" !== Uw) return Fw;
      try {
        var jw;
        const ww = Pw,
          Fw = "webgl" === Uw ? ww.getContext("webgl2") : ww.getContext("webgl");
        null === Fw || void 0 === Fw || null === (jw = Fw.getExtension("WEBGL_lose_context")) || void 0 === jw || jw.loseContext()
      } catch {}
      return Fw
    }
    var mU = Uw(6867);

    function fU(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Uw;
        const Fw = Pw(),
          Dw = ww ? Fw.getContext("webgl") : Fw.getContext("webgl2");
        return null !== Dw && (null === (Uw = Dw.getExtension("WEBGL_lose_context")) || void 0 === Uw || Uw.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var BU = Uw(43777),
      zU = Uw(41730);
    const YU = (SU = function(ww) {
      const Pw = new URLSearchParams(ww).get("wasmFill");
      return "any" === Pw || "cores" === Pw ? Pw : null
    }("undefined" === typeof window ? "" : window.location.search), iU = uU.c.wasm_fill_any_cores_v1, null !== SU ? "any" === SU : "any_cores" === iU);
    var SU, iU;
    const kU = "[bloxd-wasm-client]",
      xU = [6e4, 12e4];
    let GU, vU = null;

    function CU(ww, Pw) {
      clearTimeout(GU), vU = ww;
      const Uw = (ww, Fw, Dw) => {
        GU = setTimeout((() => {
          const {
            due: Dw,
            filledBefore: uw
          } = (0, BU.e)(), jw = function(ww, Pw, Uw) {
            if (!(0, zU.c)(YU)) return "gate";
            const Fw = ww.joined();
            return null === Fw ? "no-game" : Fw !== vU ? "other-game" : ww.halted() ? "halted" : Pw > 0 ? null : Uw > 0 ? "filled-before" : "none-listed"
          }(Pw, Dw, uw);
          if ((0, Ww.logClientMeasurement)("wasm_cache_fill", {
              due: Dw,
              filledBefore: uw,
              atS: Fw / 1e3
            }, {
              result: null !== jw && void 0 !== jw ? jw : "filling"
            }), null === jw) {
            console.info(`${kU} wasm cache fill: downloading ${Dw} module(s) for the HTTP cache, ${Fw/1e3} s after playable`);
            const ww = performance.now();
            return void(0, BU.g)().then((Pw => {
              let {
                downloaded: Uw,
                failed: Fw
              } = Pw;
              const Dw = (0, BU.e)().due,
                uw = Math.round(performance.now() - ww),
                jw = Fw > 0 ? "failed" : Dw > 0 ? "left" : "filled";
              (0, Ww.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Uw,
                failed: Fw,
                left: Dw,
                ms: uw
              }, {
                result: jw
              }), console.info(`${kU} wasm cache fill ${jw}: ${Uw} downloaded, ${Fw} failed, ${Dw} still due, ${uw} ms`)
            }))
          }
          const pw = "gate" === jw ? void 0 : xU[ww + 1],
            ow = `${kU} wasm cache fill skipped: ${jw}, ${Fw/1e3} s after playable, ${`${Dw} module(s) due, ${uw} filled before`}${void 0===pw?"":"; checking again later"}`;
          "none-listed" === jw || "filled-before" === jw ? console.info(ow) : "gate" !== jw && console.warn(ow), void 0 !== pw && Uw(ww + 1, pw, pw - Fw)
        }), Dw)
      };
      Uw(0, xU[0], xU[0])
    }
    var yU = Uw(41400),
      RU = Uw(1161);
    const OU = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var cU = Uw(43851);
    class TU {
      constructor(ww, Pw, Uw) {
        this.showView = ww, this.holdForAd = Pw, this.render = Uw
      }
      pointerUnlockRequestsChanged() {
        (0, sU.B)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, sU.s)())
        }]
      }
      setGameViewShown(ww) {
        this.showView(ww)
      }
      setGameView(ww) {
        (0, cU.k)(ww)
      }
      videoAdHold(ww, Pw) {
        this.holdForAd(ww, Pw)
      }
      gameRender() {
        return this.render()
      }
    }
    class JU {
      leave(ww) {
        ! function(ww) {
          if (null !== (0, Qw.e)().websocketUrl) try {
            (0, bw.E)().leaveGame(ww)
          } finally {
            (0, Qw.t)({
              websocketUrl: null
            })
          }
        }(ww)
      }
      isReplay() {
        return !1
      }
    }
    class VU {
      constructor(ww) {
        this.workMs = ww
      }
      watchFrameStarts(ww) {
        return (0, bw.q)(ww)
      }
      watchFrames(ww) {
        return (0, bw.o)(ww)
      }
      watchTicks(ww) {
        return (0, bw.s)(ww)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var rU = Uw(41570),
      IU = Uw(1790),
      XU = Uw(43858);

    function NU(ww) {
      return ww >= 0 ? Math.min(1, ww) : 0
    }

    function bU(ww, Pw) {
      const {
        fade: Uw
      } = ww;
      return null === Uw || Pw - Uw.at >= Uw.ms ? ww.volume : Uw.from + (ww.volume - Uw.from) * Math.max(0, (Pw - Uw.at) / Uw.ms)
    }

    function wF(ww) {
      const Pw = Object.entries(ww),
        Uw = new Uint32Array(Pw.length);
      let Fw = 0;
      for (const [jw, [, pw]] of Pw.entries()) Uw[jw] = pw.length, Fw += pw.length;
      const Dw = new Float64Array(3 * Fw);
      let uw = 0;
      for (const [, jw] of Pw)
        for (const ww of jw) Dw.set(ww, uw), uw += 3;
      return {
        blocks: Pw.map((ww => {
          let [Pw] = ww;
          return Pw
        })).join("\0"),
        counts: Uw,
        values: Dw
      }
    }
    class PF {
      constructor(ww, Pw) {
        this.core = ww, this.warn = Pw, this.latest = 0
      }
      async feed() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UF;
        const Pw = ++this.latest;
        let Uw;
        try {
          Uw = await ww()
        } catch (Fw) {
          return void(this.core.isStopped || Pw !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Fw))
        }
        Pw === this.latest && (this.core.setBlockColours(Uw) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function UF() {
      return wF((await Uw.e(10).then((() => Uw(39122)))).averageColors)
    }
    var FF = Uw(7773),
      DF = Uw(7782),
      uF = Uw(41417),
      jF = Uw(6151),
      pF = Uw(41563),
      oF = Uw(41388),
      LF = Uw(789),
      KF = Uw(42608),
      tF = Uw(785),
      eF = Uw(472),
      QF = Uw(41311);
    const hF = [3e4, 12e4, 3e5];
    class EF extends Error {}
    const ZF = {
      mobTypes: LF.p,
      vehicleTypes: KF.c,
      mobAiStates: LF.n,
      playerPoses: tF.i
    };
    var gF = Uw(41297),
      WF = Uw(41318),
      nF = Uw(41347),
      sF = Uw(41411),
      aF = Uw(5827),
      AF = Uw(1280),
      lF = Uw(9797),
      dF = Uw(43864),
      HF = Uw(43868),
      qF = Uw(3461),
      MF = Uw(1632);
    const mF = "Reconnecting";
    class fF {
      constructor(ww) {
        this.hooks = ww, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ww => {
          ww.persisted || this.leave()
        }, this.controller = new qF.h((Pw => ww.reconnect(Pw)), {
          isSessionLive: () => !this.ended && ww.isLive(),
          onPhaseChanged: ww => {
            this.onPhaseChanged(ww)
          },
          onReconnected: Pw => {
            ww.onReconnected(Pw)
          },
          onGaveUp: Pw => {
            !this.ended && ww.isLive() && ww.onGaveUp(this.sessionBased, Pw)
          }
        })
      }
      onInitialInfo(ww, Pw) {
        this.graceMs = ww, this.sessionBased = Pw
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ww) {
        this.ended || this.controller.onConnectionLost(ww, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ww = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Pw = this.controller.heldToken;
        this.end(), ww && "" !== Pw && this.hooks.releaseSeat(Pw)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ww) {
        const Pw = (0, qF.H)(ww);
        Pw !== this.stopped && (this.stopped = Pw, this.hooks.freeze(Pw));
        const Uw = "frozen" === ww || "resuming" === ww && this.frozen;
        Uw && !this.frozen ? (0, MF.y)(mF, {
          overridesPause: !0
        }) : !Uw && this.frozen && (0, MF.w)(mF), this.frozen = Uw, this.setListening("connected" !== ww), ow.l.Kt(qF.E, Uw ? "frozen" : ww)
      }
      setListening(ww) {
        ww !== this.listening && (this.listening = ww, ww ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var BF = Uw(7651),
      zF = Uw(4302);
    const YF = zF.z.KeysDisabled | zF.z.LookFrozen | zF.z.ClicksSuppressed,
      SF = qF.k;
    var iF = (0, HF.d)("resumingConn");
    class kF {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ww, this.now = Pw, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, iF, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new fF({
          reconnect: ww => this.reconnect(ww),
          isLive: () => ww.isLive(),
          onReconnected: Pw => {
            this.landed = Pw, ww.onReconnected(Pw), this.landIfResumed()
          },
          onGaveUp: (Pw, Uw) => {
            this.abortAttempt(), ww.onGaveUp(Pw, Uw)
          },
          freeze: Pw => {
            ww.sG(Pw), (0, BF.f)(YF, Pw ? YF : 0, "reconnectFreeze")
          },
          releaseSeat: ww => {
            this.releaseSeat(ww)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, dF.b)(this, iF)[iF]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ww) {
        let {
          conn: Pw,
          graceMs: Uw,
          sessionBased: Fw,
          replayOffer: Dw
        } = ww;
        this.session.onInitialInfo(Uw, Fw), this.isResuming() && (this.initialInfoConn = Pw, this.initialInfoOffer = Dw, this.landIfResumed())
      }
      onResumeComplete(ww) {
        0 !== ww && (ww === (0, dF.b)(this, iF)[iF] ? ((0, dF.b)(this, iF)[iF] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ww))
      }
      onDropped(ww) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, dF.b)(this, iF)[iF] = 0, this.session.onConnectionLost(ww)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, dF.b)(this, iF)[iF] = 0, this.session.end()
      }
      reconnect(ww) {
        const Pw = this.attempt;
        if (null !== Pw && this.awaitingJoinRoom(Pw)) return Pw.result;
        this.abortAttempt();
        const Uw = new AbortController,
          Fw = this.drops,
          Dw = {
            attachedAt: null
          },
          uw = this.shell.reconnect(ww, Uw.signal, (() => {
            Dw.attachedAt = this.now()
          })).then((ww => {
            if (this.clearAttempt(jw), this.drops !== Fw) throw new Error("the resumed room dropped before its attempt settled");
            return ww
          }), (ww => {
            throw this.clearAttempt(jw), ww
          })),
          jw = {
            abort: Uw,
            socket: Dw,
            result: uw
          };
        return this.attempt = jw, uw
      }
      clearAttempt(ww) {
        this.attempt === ww && (this.attempt = null)
      }
      abortAttempt() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Pw = this.attempt;
        this.attempt = null, null === Pw || void 0 === Pw || Pw.abort.abort(ww)
      }
      awaitingJoinRoom(ww) {
        const Pw = ww.socket.attachedAt;
        return null !== Pw && this.now() - Pw < SF
      }
      releaseSeat(ww) {
        const Pw = this.attempt,
          Uw = null !== Pw && this.awaitingJoinRoom(Pw);
        this.abortAttempt(new tP.t), Uw || this.shell.releaseSeat(ww)
      }
      landIfResumed() {
        const ww = this.landed;
        if (null !== ww && ww.conn === this.initialInfoConn) {
          const Pw = this.initialInfoOffer && this.completedEarlyConn !== ww.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Pw) return void this.session.onResumed();
          (0, dF.b)(this, iF)[iF] = ww.conn, this.session.onResuming()
        }
      }
    }
    class xF {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ww, this.now = Pw, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ww;
          const Pw = this.now(),
            Uw = Pw - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Pw;
          const Fw = "visible" === document.visibilityState;
          !Fw || Uw && this.wasVisible || (this.resumedAt = Pw), this.wasVisible = Fw, Fw && null !== (ww = OU.serverSilenceExcused) && void 0 !== ww && ww.call(OU) ? this.lastHeardAt = Pw : Fw && Pw - this.lastHeardAt > 12e3 && Pw - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Pw(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var GF = Uw(43877),
      vF = Uw(41367),
      CF = Uw(41358),
      yF = Uw(3040),
      RF = Uw(2577),
      OF = Uw(6666),
      cF = Uw(41390),
      TF = Uw(8012);

    function JF(ww) {
      let {
        pack: Pw,
        gameSource: Uw
      } = ww;
      if (null !== Uw && "" !== Uw) return `game:${Uw}`;
      if (null === Pw) return "default";
      const {
        id: Fw,
        version: Dw
      } = Pw.metaData;
      if (Fw !== yF.o.CUSTOM) return `${Fw}@${Dw}`;
      const uw = [];
      for (const jw of [Pw.textureOverrides, Pw.modelOverrides, Pw.animations])
        for (const [ww, Pw] of Object.entries(null !== jw && void 0 !== jw ? jw : {})) uw.push(`${ww}:${Pw.length}`);
      return `${Fw}:${(0,RF.n)(uw.join())}`
    }
    var VF = Uw(6907),
      rF = Uw(6167),
      IF = Uw(43885),
      XF = Uw(1227),
      NF = Uw(6169),
      bF = Uw(127),
      wD = Uw(5962),
      PD = Uw(5915),
      UD = Uw(5951),
      FD = Uw(5934),
      DD = Uw(38527),
      uD = Uw(6678),
      jD = Uw(41449),
      pD = Uw(41442),
      oD = Uw(41457);
    const LD = DF._.ChunkRequested | DF._.ChunkStored | DF._.MeshLanded | DF._.PlayerChunk | DF._.WorldgenQueued | DF._.WorldgenGenerated;
    var KD = Uw(6353),
      tD = Uw(42338),
      eD = Uw(4308),
      QD = Uw(2162),
      hD = Uw(2274),
      ED = Uw(1894),
      ZD = Uw(5363),
      gD = Uw(833),
      WD = Uw(897);
    const nD = 5,
      sD = 1e4,
      aD = 150,
      AD = aD + 10;
    let lD, dD = [],
      HD = 0,
      qD = !1;

    function MD(ww, Pw) {
      qD || (qD = !0, document.addEventListener("pointerlockchange", (() => {
        HD++
      })));
      const Uw = HD,
        Fw = performance.now();
      clearTimeout(lD), lD = setTimeout((() => {
        const Dw = performance.now();
        Dw - Fw > 2 * aD || !ww() || ! function(ww) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && HD === ww && !(0, ew.h)()
        }(Uw) || (dD = dD.filter((ww => Dw - ww < sD)), dD.length >= nD || (dD.push(Dw), window.focus(), Pw()))
      }), aD)
    }
    var mD = Uw(2368);

    function fD(ww) {
      const Pw = ww instanceof Element && ww !== document.body && ww !== document.documentElement && !(0, hD.p)(ww) && !ww.closest("#root");
      return {
        editable: (0, mD.e)(ww),
        outsideView: Pw
      }
    }
    var BD = Uw(4311),
      zD = Uw(7800),
      YD = Uw(6358);
    const SD = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((ww => `[role='${ww}']:not([aria-disabled='true'])`))].join(", ");
    class iD {
      constructor(ww) {
        this.ask = ww, this.askTimer = void 0, this.askFrame = 0, this.onPointer = ww => {
          (0, sU.p)() && "mouse" === ww.pointerType && ("pointercancel" === ww.type ? this.end(!1) : "pointerup" !== ww.type && 0 !== ww.buttons || this.end(!0))
        }
      }
      press(ww) {
        this.end(!1);
        const Pw = function(ww) {
          return ww instanceof Element && (null !== ww.closest(SD) || "pointer" === getComputedStyle(ww).cursor)
        }(ww);
        return Pw && (0, sU.N)(!0), Pw
      }
      end(ww) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, sU.p)() && ((0, sU.N)(!1), ww && ((0, YD.e)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var kD = Uw(1691),
      xD = Uw(43891),
      GD = Uw(7182);
    const vD = 1e3 / 72;
    class CD {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ww, Pw, Uw) {
        if (null !== this.fell) return null;
        if (!Uw) return this.leftPlay(), null;
        const Fw = this.lastMs;
        if (this.lastMs = ww, null === Fw) return null;
        const Dw = ww - Fw;
        if (!(Dw > 0) || Dw > 5e3) return this.leftPlay(), this.lastMs = ww, null;
        this.started = !0, this.playMs += Dw, this.sinceEnteredMs += Dw, this.windowMs += Dw, this.intervals.push(Dw);
        const uw = Dw > GD.d,
          jw = "drawn" !== Pw;
        return this.late += uw ? 1 : 0, this.undrawn += jw ? 1 : 0, this.hitches += uw || jw ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ww = this.intervals.length,
          Pw = yD(this.intervals),
          Uw = this.late / ww,
          Fw = this.undrawn / ww,
          Dw = Pw <= 20 && this.hitches / ww >= .2,
          uw = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), uw ? (this.badInRow = Dw ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Pw,
          lateShare: Uw,
          undrawnShare: Fw
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function yD(ww) {
      var Pw;
      const Uw = [...ww].sort(((ww, Pw) => ww - Pw));
      return null !== (Pw = Uw[Uw.length >> 1]) && void 0 !== Pw ? Pw : Number.NaN
    }
    const RD = 1e3,
      OD = {
        look: 1 / 0,
        press: 1 / 0
      };
    let cD = null,
      TD = !1;

    function JD(ww, Pw) {
      if (!TD) return;
      null !== cD && cD[Pw ? "lookStamps" : "pressStamps"]++;
      const Uw = Pw ? "look" : "press";
      ww < OD[Uw] && (OD[Uw] = ww)
    }

    function VD(ww, Pw, Uw, Fw) {
      if ("mid_frames" !== Pw) return ww;
      const {
        parts: Dw,
        overridden: uw
      } = (0, FD.k)();
      if (!Dw.has("transfer")) return console.info(`[mid frames] parts ${[...Dw].join(",")||"none"}: no transfer`), ww;
      uw && console.info(`[mid frames] parts ${[...Dw].join(",")}`);
      const jw = Uw ? Fw ? function() {
        var ww;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Pw = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Pw || void 0 === Pw || null === (ww = Pw.getExtension("WEBGL_lose_context")) || void 0 === ww || ww.loseContext(), null !== Pw
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== jw ? (console.info(`[mid frames] none this session: ${jw}`), ww) : ww.transferControlToOffscreen()
    }
    class rD {
      constructor() {
        this.element = null
      }
      set(ww) {
        if (ww === (null !== this.element)) return;
        var Pw;
        if (!ww) return null === (Pw = this.element) || void 0 === Pw || Pw.remove(), void(this.element = null);
        const Uw = document.createElement("div");
        Uw.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Uw), Uw.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Uw
      }
    }
    class ID {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ww, this.sumMs = 0, this.count = 0
      }
      add(ww) {
        this.sumMs += ww, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ww) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class XD {
      constructor(ww, Pw, Uw) {
        var Fw, Dw;
        this.arm = ww, this.offscreen = Pw, this.host = Uw, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new rD, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, kD.l)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new ID(null === (Fw = this.lagSamples) || void 0 === Fw ? void 0 : Fw.raf), this.lagMid = new ID(null === (Dw = this.lagSamples) || void 0 === Dw ? void 0 : Dw.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new CD, this.drewMid = !1;
        const {
          parts: uw,
          overridden: jw
        } = (0, FD.k)();
        this.parts = uw, this.partsOverridden = jw, this.since = performance.now(), TD = !0, OD.look = 1 / 0, OD.press = 1 / 0, null !== this.lagSamples && (cD = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ww, Pw, Uw, Fw) {
          window.__bloxdMidFrameLag = () => ({
            arm: ww,
            offscreen: Pw,
            raf: ND(Uw.raf),
            mid: ND(Uw.mid),
            counts: {
              ...Fw
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, cD))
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
      holds(ww, Pw) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ww && !(0, xD.c)(RD, Pw)
      }
      animationFrame(ww) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ww - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ww
      }
      afterAnimationFrame(ww, Pw, Uw) {
        const Fw = performance.now();
        "drawn" === Pw && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Fw, !0));
        const Dw = this.host.inGame(),
          uw = this.fallBackWatch.frame(ww, Pw, Dw && !document.hidden);
        if (null !== uw && this.fallBack(uw), this.hold.set(this.holds(Dw, Fw)), Fw - this.since >= 6e4 && this.Wt(Fw), !this.drawsMids) return;
        const jw = this.intervalMs(),
          pw = this.skipWhy(Dw, jw, Pw, Fw - Uw, Fw);
        null === pw ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ww + jw / 2 - Fw))) : this.skip(pw)
      }
      fallBack(ww) {
        this.clearTimer(),
          function(ww, Pw, Uw) {
            (0, Ww.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ww.playMs / 1e3),
              median_ms: Math.round(10 * ww.medianMs) / 10,
              late_pct: Math.round(100 * ww.lateShare),
              undrawn_pct: Math.round(100 * ww.undrawnShare)
            }, {
              ...Uw,
              drew: Pw ? "yes" : "no"
            }), (0, Ew.K)({
              value: Pw ? "midfb_drew" : "midfb_shadow",
              playMs: ww.playMs
            })
          }(ww, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), TD = !1, this.Wt(performance.now())
      }
      skipWhy(ww, Pw, Uw, Fw, Dw) {
        return ww ? document.hidden ? "hidden" : (0, xD.c)(RD, Dw) ? "projected" : Pw >= vD && Pw <= 20 ? "paced" === Uw ? "gpu_paced" : Math.max(Fw, this.midCostMs) > Pw / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, xD.c)(RD, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ww = performance.now(),
          Pw = this.host.runMid(ww);
        switch (this.midCostMs = performance.now() - ww, Pw) {
          case FF.Lb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case FF.Lb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case FF.Lb.NotDrawn:
            this.skip("not_drawn");
            break;
          case FF.Lb.Refused:
            this.skip("refused"), this.countRefusal(ww)
        }
      }
      intervalMs() {
        return yD(this.intervals)
      }
      skip(ww) {
        var Pw;
        this.skips.set(ww, (null !== (Pw = this.skips.get(ww)) && void 0 !== Pw ? Pw : 0) + 1), null !== this.lagSamples && this.count(`skip_${ww}`)
      }
      countRefusal(ww) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Pw = this.host.midRefusal(ww);
        0 === Pw && this.count("refused_unexplained");
        for (let Uw = 0; Uw < 32; Uw++) Pw & 1 << Uw && this.count(`refused_bit_${Uw}`)
      }
      count(ww) {
        var Pw;
        null !== this.lagSamples && null !== cD && (cD[ww] = (null !== (Pw = cD[ww]) && void 0 !== Pw ? Pw : 0) + 1)
      }
      drew(ww, Pw, Uw) {
        const Fw = Uw ? Math.min(OD.look, OD.press) : OD.look;
        Fw !== 1 / 0 && ww.add(Pw - Fw), OD.look = 1 / 0, Uw && (OD.press = 1 / 0)
      }
      Wt(ww) {
        var Pw, Uw;
        const Fw = (ww - this.since) / 1e3;
        if (0 === this.rafDrawn || Fw <= 0) return void(this.since = ww);
        const Dw = this.intervalMs(),
          uw = {
            seconds: Math.round(Fw),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Fw * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Dw) ? Math.round(10 * Dw) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [jw, pw] of this.skips) uw[`skip_${jw}`] = pw;
        (0, Ww.logClientMeasurement)("mid_frames", uw, this.tags), this.since = ww, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new ID(null === (Pw = this.lagSamples) || void 0 === Pw ? void 0 : Pw.raf), this.lagMid = new ID(null === (Uw = this.lagSamples) || void 0 === Uw ? void 0 : Uw.mid)
      }
    }

    function ND(ww) {
      const Pw = [...ww].sort(((ww, Pw) => ww - Pw)),
        Uw = ww => {
          var Uw;
          return 0 === Pw.length ? null : null !== (Uw = Pw[Math.min(Pw.length - 1, Math.ceil(ww * Pw.length) - 1)]) && void 0 !== Uw ? Uw : null
        };
      return {
        n: Pw.length,
        p50: Uw(.5),
        p90: Uw(.9),
        p99: Uw(.99)
      }
    }
    const bD = new Set([FF.qb.KeyDown, FF.qb.MouseMove, FF.qb.MouseDown, FF.qb.Wheel, FF.qb.TouchStart, FF.qb.TouchMove]);

    function wu(ww) {
      return (ww.shiftKey ? FF.Pb.Shift : 0) | (ww.ctrlKey ? FF.Pb.Ctrl : 0) | (ww.altKey ? FF.Pb.Alt : 0) | (ww.metaKey ? FF.Pb.Meta : 0) | ("repeat" in ww && ww.repeat ? FF.Pb.Repeat : 0) | (ww.isTrusted ? 0 : FF.Pb.Untrusted | function(ww) {
        try {
          const {
            editable: Pw,
            outsideView: Uw
          } = fD(ww.target);
          return (Pw ? FF.Pb.UntrustedEditable : 0) | (Uw ? FF.Pb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ww))
    }

    function Pu(ww) {
      return "touchOnly" !== (0, gD.d)() && "function" === typeof ww.requestPointerLock && !(0, ED.h)(navigator.userAgent)
    }

    function Uu(ww) {
      return 0 === ww.button ? ww.altKey ? zD.m["Alt+Left Click"] : zD.m.Mouse1 : 1 === ww.button ? zD.m.Mouse2 : zD.m.Mouse3
    }

    function Fu(ww) {
      return 1 === ww ? 4 : 2 === ww ? 2 : 1 << ww
    }
    const Du = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      uu = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      ju = 32768,
      pu = 1;

    function ou(ww) {
      return Math.min(Math.max(Math.round(ww), 0), 65535)
    }

    function Lu(ww, Pw, Uw) {
      const Fw = [],
        Dw = (ww, Pw, Uw, Dw) => {
          const uw = ww => {
            (0, hD.w)(ww) || Uw(ww)
          };
          ww.addEventListener(Pw, uw, Dw), Fw.push((() => {
            ww.removeEventListener(Pw, uw, Dw)
          }))
        },
        uw = {
          capture: !0,
          passive: !0
        },
        jw = (ww, Uw, Fw, Dw, uw) => (!(0, BD.b)() || !bD.has(ww)) && (Pw(ww, Uw, Fw, Dw, uw), !0),
        pw = () => document.pointerLockElement === ww,
        ow = (0, WD.e)(),
        Lw = ww => {
          ww.ctrlKey && Uw.ctrlCombosAreGames() && !(0, BF.c)(ww.target) && !(0, ZD.e)(ww) && ww.preventDefault()
        },
        Kw = (ww, Fw, Dw) => {
          Uw.inspect(ww, Fw, !1), Pw(FF.qb.KeyUp, Fw, 0, 0, (0, eD.i)(Dw, ww.timeStamp)), Uw.keyReleased(Fw)
        },
        tw = new Map,
        ew = (ww, Pw, Uw) => ww[Uw] || ("AltRight" === Pw || "ControlLeft" === Pw) && ww.getModifierState("AltGraph"),
        Qw = new Map,
        hw = () => {
          tw.clear(), Qw.clear()
        },
        Ew = ww => {
          if (ww.isTrusted && document.hasFocus())
            for (const [Pw, Uw] of Qw) Qw.delete(Pw), ew(ww, Pw, Uw) || (tw.delete(Pw), Kw(ww, zD.m[Pw], wu(ww)))
        };
      ww.tabIndex = -1;
      let Zw = 0,
        gw = 0;
      const Ww = () => {
          const Pw = ww.getBoundingClientRect();
          Zw = Pw.left, gw = Pw.top
        },
        nw = !Uw.canLock(),
        sw = nw && (0, ED.h)(navigator.userAgent);
      let aw = "mouse";
      const Aw = () => !pw() && ("mouse" === aw || !Uw.touchUiShown()),
        lw = (ww, Pw, Uw) => {
          const Fw = (ou(ww.clientX - Zw) | ou(ww.clientY - gw) << 16) >>> 0;
          jw(FF.qb.MouseMove, FF.Tb.Point, Pw, Uw, Fw)
        },
        dw = () => {
          Uw.viewShown() && (0, sU.W)()
        };
      let Hw = !1,
        qw = 0;
      const Mw = () => {
        Hw && (Hw = !1, Uw.viewShown() && (0, sU.T)())
      };
      Fw.push((() => {
        clearTimeout(qw)
      })), Dw(window, "keydown", (ww => {
        "Escape" === ww.key ? (0, sU.G)(!0) : ww.repeat || (0, BF.c)(ww.target) || (Hw = !0, clearTimeout(qw), qw = window.setTimeout(Mw, 0))
      }), uw), Dw(window, "keydown", (ww => {
        Mw(), Lw(ww), Ew(ww);
        const Pw = zD.m[ww.code];
        if ("number" !== typeof Pw || !Uw.viewShown()) return;
        const Fw = (0, BF.c)(ww.target);
        Fw || !Uw.prevents(Pw) && !Du.has(ww.code) || ww.preventDefault(), ww.repeat || Uw.inspect(ww, Pw, !0), jw(FF.qb.KeyDown, Pw, 0, 0, (0, eD.i)(wu(ww), ww.timeStamp)) && tw.set(ww.code, Pw), Fw || Uw.keyPressed(Pw)
      }), {
        capture: !1,
        passive: !1
      }), Dw(window, "keyup", (ww => {
        "Escape" === ww.key && (0, sU.G)(!1), Lw(ww), tw.delete(ww.code), Qw.delete(ww.code), Ew(ww);
        const Pw = zD.m[ww.code];
        "number" === typeof Pw && Kw(ww, Pw, wu(ww))
      }), {
        capture: !0,
        passive: !1
      }), Dw(window, "mousemove", (ww => {
        "mouse" === aw && Aw() ? lw(ww, ww.movementX, ww.movementY) : pw() ? (JD(ww.timeStamp, !0), jw(FF.qb.MouseMove, FF.Tb.Stamped, ww.movementX, ww.movementY, (0, eD.i)(0, ww.timeStamp))) : jw(FF.qb.MouseMove, 0, ww.movementX, ww.movementY, 0)
      }), uw);
      let mw = 0,
        fw = 0;
      const Bw = [];
      let zw = 0,
        Yw = !1;
      const Sw = (ww, Fw) => {
          var Dw;
          const uw = Fw <= 2 ? null !== (Dw = Bw[Fw]) && void 0 !== Dw ? Dw : Uu(ww) : void 0;
          void 0 !== uw && Uw.inspect(ww, uw, !1), Pw(FF.qb.MouseUp, Fw, ww.clientX, ww.clientY, (0, eD.i)(wu(ww), ww.timeStamp)), void 0 !== uw && Uw.keyReleased(uw)
        },
        iw = (ww, Pw, Uw) => {
          const Fw = ww.isTrusted && "number" === typeof ww.buttons;
          if (Uw && (zw = Fw && 0 !== (ww.buttons & Fu(Pw)) ? zw | 1 << Pw : zw & ~(1 << Pw)), !Fw) return; - 1 === Pw && 0 !== ww.buttons && (Yw = !0);
          const Dw = (fw | mw) & zw;
          if (0 !== Dw && (-1 !== Pw || Yw))
            for (let uw = 0; Dw >> uw !== 0; uw++) {
              const Uw = 1 << uw;
              uw !== Pw && 0 !== (Dw & Uw) && 0 === (ww.buttons & Fu(uw)) && (zw &= ~Uw, mw &= ~Uw, 0 !== (fw & Uw) && (fw &= ~Uw, Sw(ww, uw)))
            }
        };
      let kw = !1,
        xw = !1;
      Dw(ww, "mousedown", (ww => {
        if ((0, BD.b)()) return;
        Ew(ww), iw(ww, ww.button, !0);
        const Fw = 1 << ww.button;
        if (!pw() && (0, sU.R)() && (0, sU.d)() && (xw = !0, !kw)) return void(mw |= Fw);
        mw &= ~Fw;
        const Dw = ww.button <= 2 ? Uu(ww) : void 0;
        void 0 !== Dw && (Bw[ww.button] = Dw, Uw.inspect(ww, Dw, !0)), Aw() && lw(ww, 0, 0), Pw(FF.qb.MouseDown, ww.button, ww.clientX, ww.clientY, (0, eD.i)(wu(ww), ww.timeStamp)), fw |= Fw, void 0 !== Dw && Uw.keyPressed(Dw)
      }), uw), Dw(window, "mouseup", (ww => {
        Ew(ww), iw(ww, ww.button, !1);
        const Pw = 1 << ww.button,
          Uw = 0 !== (mw & ~fw & Pw);
        mw &= ~Pw, fw &= ~Pw, Uw || Sw(ww, ww.button)
      }), uw), Dw(ww, "contextmenu", (ww => {
        ww.preventDefault()
      }), {
        passive: !1
      });
      const Gw = ww => {
        (pw() || (0, sU.n)() && (0, MF.A)()) && (ww.ctrlKey || ow && !document.fullscreenElement) && ww.preventDefault()
      };
      Dw(ww, "wheel", (ww => {
        Gw(ww), Ew(ww), iw(ww, -1, !1), jw(FF.qb.Wheel, ww.deltaMode, ww.deltaX, ww.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const vw = {
          capture: !0,
          passive: !1
        },
        Cw = ww => {
          ww ? window.addEventListener("wheel", Gw, vw) : window.removeEventListener("wheel", Gw, vw)
        };
      Cw((0, sU.n)()), Fw.push((0, sU.y)(Cw)), Fw.push((() => {
        Cw(!1)
      }));
      const yw = new Map,
        Rw = new Set,
        Ow = ww => {
          const Pw = "stylus" === ww.touchType;
          for (const Uw of yw.values())
            if (!Uw.touched && (Pw || Math.abs(ww.clientX - Uw.x) <= pu && Math.abs(ww.clientY - Uw.y) <= pu)) return Uw.touched = !0, !0;
          return !1
        },
        Tw = ww => 32767 & ww,
        Jw = new Set,
        Vw = ww => Uw => {
          JD(Uw.timeStamp, ww === FF.qb.TouchMove);
          const Fw = (0, eD.i)(wu(Uw), Uw.timeStamp);
          ww !== FF.qb.TouchStart && ww !== FF.qb.TouchMove || ((ww, Uw) => {
            const Fw = ww.touches;
            if (Fw)
              for (const Dw of Jw) {
                let ww = !1;
                for (let Pw = 0; Pw < Fw.length && !ww; Pw++) ww = Tw(Fw[Pw].identifier) === Dw;
                ww || (Jw.delete(Dw), Pw(FF.qb.TouchCancel, Dw, 0, 0, Uw))
              }
          })(Uw, Fw);
          const Dw = Uw.changedTouches;
          for (let Pw = 0; Pw < Dw.length; Pw++) {
            const Uw = Dw[Pw];
            if (ww === FF.qb.TouchStart && Ow(Uw) && Rw.add(Uw.identifier), Rw.has(Uw.identifier)) {
              ww !== FF.qb.TouchEnd && ww !== FF.qb.TouchCancel || Rw.delete(Uw.identifier);
              continue
            }
            const uw = Tw(Uw.identifier),
              pw = jw(ww, uw, Uw.clientX - Zw, Uw.clientY - gw, Fw);
            ww === FF.qb.TouchStart ? pw && Jw.add(uw) : ww !== FF.qb.TouchMove && Jw.delete(uw)
          }
        },
        rw = Vw(FF.qb.TouchStart);
      Dw(ww, "touchstart", (ww => {
        ww.preventDefault(), (0, BD.b)() || (Uw.touchStarting(), rw(ww))
      }), {
        passive: !1
      }), Dw(ww, "touchmove", Vw(FF.qb.TouchMove), uw), Dw(ww, "touchend", Vw(FF.qb.TouchEnd), uw), Dw(ww, "touchcancel", Vw(FF.qb.TouchCancel), uw);
      const Iw = ww => ju | 32767 & ww,
        Xw = (ww, Pw) => {
          jw(ww, Iw(Pw.pointerId), Pw.clientX - Zw, Pw.clientY - gw, (0, eD.i)(wu(Pw), Pw.timeStamp))
        },
        Nw = new iD(dw);
      Dw(window, "pointerdown", (Pw => {
        aw = Pw.pointerType, "mouse" === Pw.pointerType && (Pw.target === ww ? Nw.end(!1) : Nw.press(Pw.target) || dw())
      }), uw);
      for (const KP of ["pointerup", "pointercancel", "pointermove"]) Dw(window, KP, Nw.onPointer, uw);
      Fw.push((() => {
        Nw.end(!1)
      })), Dw(ww, "pointerdown", (ww => {
        "pen" === ww.pointerType && 0 === ww.button && (0, sU.n)() && (0, MF.A)() && (ww.preventDefault(), (0, BD.b)() || (yw.set(ww.pointerId, {
          x: ww.clientX,
          y: ww.clientY,
          touched: !1
        }), Uw.touchStarting(), Xw(FF.qb.TouchStart, ww)))
      }), {
        passive: !1
      }), Dw(window, "pointermove", (ww => {
        aw = (ww => sw && "touch" === ww.pointerType && 0 === ww.buttons)(ww) ? "mouse" : ww.pointerType, yw.has(ww.pointerId) && Xw(FF.qb.TouchMove, ww), "mouse" !== aw && Aw() && lw(ww, 0, 0)
      }), uw);
      const bw = ww => Pw => {
        yw.delete(Pw.pointerId) && Xw(ww, Pw)
      };
      Dw(window, "pointerup", bw(FF.qb.TouchEnd), uw), Dw(window, "pointercancel", bw(FF.qb.TouchCancel), uw);
      let wP = 0,
        PP = !1;
      const UP = () => {
          wP = 0, PP && Uw.coverHeld() || (Ww(), Uw.resized())
        },
        FP = () => {
          if (PP && Uw.coverHeld()) return;
          const ww = Uw.sizeCanvas();
          null !== ww && (PP = !0, Pw(FF.qb.Resize, 0, ww.cssWidth, ww.cssHeight, (0, eD.g)(ww.renderScale))), Ww(), Uw.resized(), 0 === wP && (wP = requestAnimationFrame(UP))
        };
      Dw(window, "resize", FP, uw), Fw.push(Uw.watchRenderScale(FP)), Fw.push((() => {
        cancelAnimationFrame(wP)
      })), Dw(window, "focus", (ww => {
        ww.isTrusted && (Pw(FF.qb.Focus, 0, 0, 0, 0), Uw.viewShown() && (0, sU.W)())
      }), {
        passive: !0
      });
      const DP = () => {
          (0, sU.G)(!1), Nw.end(!1), mw = 0
        },
        uP = () => {
          Jw.clear(), yw.clear(), Rw.clear()
        };
      let jP = 0,
        pP = 0;
      Dw(window, "blur", (Fw => {
        DP(), (0, sU.l)();
        for (const ww of tw.keys()) {
          const Pw = uu.get(ww);
          void 0 !== Pw && Qw.set(ww, Pw)
        }
        Fw.isTrusted && ((ww => {
          for (const [Uw, Fw] of yw) Pw(FF.qb.TouchCancel, Iw(Uw), Fw.x, Fw.y, (0, eD.i)(0, ww));
          yw.clear()
        })(Fw.timeStamp), Pw(FF.qb.Blur, FF.p.KeepTouches, 0, 0, 0)), ow && Fw.isTrusted && (MD((() => (0, MF.A)() && Uw.viewShown()), (() => {
          ww.focus({
            preventScroll: !0
          })
        })), clearTimeout(pP), pP = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ww of tw.values()) Kw(Fw, ww, 0);
            hw()
          }
        }), AD)), clearTimeout(jP), jP = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, MF.A)() && Uw.viewShown() && ww.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Fw.push((() => {
        clearTimeout(jP), clearTimeout(pP), clearTimeout(lD)
      })), Dw(window, "mousedown", (Pw => {
        ow && Pw.isTrusted && !document.hasFocus() && (0, MF.A)() && Uw.viewShown() && (window.focus(), ww.focus({
          preventScroll: !0
        }))
      }), uw), Dw(document, "visibilitychange", (() => {
        document.hidden ? (Pw(FF.qb.Blur, 0, 0, 0, 0), uP()) : document.hasFocus() && Pw(FF.qb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Fw.push((0, BD.g)((() => {
        DP(), Pw(FF.qb.Blur, FF.p.Release, 0, 0, 0), Uw.keysReleased(), hw(), fw = 0, uP(), Pw(FF.qb.Joystick, 0, 0, 0, 0), document.hasFocus() && Pw(FF.qb.Focus, 0, 0, 0, 0)
      })));
      const oP = () => nw && !(0, sU.n)() ? FF.lc.Lockless : FF.lc.Released,
        LP = ww => {
          pw() && (kw = !1, xw = !1), Pw(FF.qb.PointerLock, pw() ? FF.lc.Locked : oP(), 0, 0, 0), (0, sU.O)(pw(), null === ww || void 0 === ww ? void 0 : ww.timeStamp)
        };
      return Dw(document, "pointerlockchange", LP, {
        passive: !0
      }), Dw(document, "pointerlockerror", (() => {
        kw ||= xw, xw = !1, (0, sU.u)()
      }), {
        passive: !0
      }), nw && Fw.push((0, sU.y)((() => {
        Pw(FF.qb.PointerLock, oP(), 0, 0, 0)
      }))), FP(), Pw(document.hasFocus() ? FF.qb.Focus : FF.qb.Blur, 0, 0, 0, 0), LP(), () => {
        for (const ww of Fw.splice(0)) ww()
      }
    }
    var Ku = Uw(6031),
      tu = Uw(6890),
      eu = Uw(38512),
      Qu = Uw(63);
    const hu = new Map(zD.d.map(((ww, Pw) => [ww, Pw]))),
      Eu = ["jump", "primary-fire", "alt-fire"],
      Zu = ["primary-fire", "alt-fire"];

    function gu(ww) {
      return `${Qu.b}${ww}`
    }
    const Wu = ["forward", "backward", "left", "right", "sprint", "jump"];

    function nu(ww) {
      const Pw = [];
      for (const Uw of ww) {
        const ww = "string" === typeof Uw ? zD.m[Uw] : void 0;
        "number" === typeof ww && Pw.push(ww)
      }
      return Pw
    }
    class su {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ww, Pw] of Object.entries(zD.f)) this.keys.set(ww, Pw);
        this.updateKeySets()
      }
      prevents(ww) {
        return this.preventKeys.has(ww)
      }
      moves(ww) {
        return this.movementKeys.has(ww)
      }
      checks(ww, Pw) {
        return (Pw ? this.checkedDown : this.checkedUp).has(ww)
      }
      sync(ww, Pw) {
        for (const [Uw, Fw] of this.keys) {
          const Dw = ww(gu(Uw)),
            uw = Array.isArray(Dw) ? nu(Dw) : zD.f[Uw];
          (uw.length !== Fw.length || uw.some(((ww, Pw) => ww !== Fw[Pw]))) && this.bind(Uw, uw, Pw)
        }
      }
      bind(ww, Pw, Uw) {
        const Fw = hu.get(ww);
        if (void 0 !== Fw) {
          Uw(FF.qb.Binding, 0, 0, 0, Fw | FF.m.Clear << 8);
          for (const uw of [...Pw, ...null !== (Dw = zD.i[ww]) && void 0 !== Dw ? Dw : []]) {
            var Dw;
            Uw(FF.qb.Binding, uw, 0, 0, Fw | FF.m.Add << 8)
          }
          this.keys.set(ww, Pw), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Fw of zD.p)
          for (const Pw of null !== (ww = this.keys.get(zD.d[Fw])) && void 0 !== ww ? ww : []) {
            var ww;
            this.preventKeys.add(Pw)
          }
        this.movementKeys.clear();
        for (const Fw of Wu)
          for (const ww of null !== (Pw = this.keys.get(Fw)) && void 0 !== Pw ? Pw : []) {
            var Pw;
            this.movementKeys.add(ww)
          }
        for (const [Fw, Dw] of [
            [this.checkedDown, Eu],
            [this.checkedUp, Zu]
          ]) {
          Fw.clear();
          for (const ww of Dw)
            for (const Pw of null !== (Uw = this.keys.get(ww)) && void 0 !== Uw ? Uw : []) {
              var Uw;
              Fw.add(Pw)
            }
        }
      }
    }
    var au = Uw(7791),
      Au = Uw(41976);
    const lu = "[bloxd-wasm-client]";
    let du = null;

    function Hu(ww, Pw) {
      du && Pw.writePendingInput() && du.push(function(ww, Pw) {
        let Uw = "";
        for (const Fw of Pw) Uw += Fw.toString(16).padStart(2, "0");
        return Uw ? `${ww} ${Uw}` : String(ww)
      }(ww, Pw.rings.input.written()))
    }
    const qu = [];

    function Mu(ww, Pw, Uw, Fw) {
      ww === FF.U.InputAction && Fw === FF.mb && qu.push(Pw.getUint32(Uw, !0))
    }
    var mu = Uw(43897),
      fu = Uw(41382);
    const Bu = 6e4,
      zu = 3e5;
    var Yu = Uw(6560);
    var Su = Uw(41498),
      iu = Uw(43903),
      ku = Uw(3);

    function xu(ww, Pw) {
      const Uw = ku.fb.encode(Pw);
      ! function(ww, Pw) {
        let Uw = Pw >= 0 ? 2 * Pw : 2 * -Pw - 1;
        for (; Uw >= 128;) ww.push(Uw % 128 | 128), Uw = Math.floor(Uw / 128);
        ww.push(Uw)
      }(ww, Uw.length);
      for (const Fw of Uw) ww.push(Fw)
    }
    let Gu, vu, Cu;
    (() => {
      const ww = ["length", 0, 1, "b", 4, "a", 3, 2, "d", "c", 72, 179, !1, "q", 216, 7, null, 151, 10, "e", 58, 60, 152, "resolv", "then", "postCo", "okies", 16, 18, 8, 143, 150, 135, 242, "LQEuc6", 512, 182, "012345", void 0, 238, 15, 77, 90, 6, 225, 5, 1023, 154, 63, 128, 12, 255, 24, 32, 243, 19, 64, 79, 156, 65535, 71, "g", 35, 47, "k", 208, 42, "=", ";", 153, !0, 256, "f", 217, "Block ", "image "];

      function Pw() {}
      "mBPAZx" in Pw && function(...Pw) {
        Kw(Pw[ww[0]] = ww[1], Pw[ww[5]] = function(...Uw) {
          return Kw(Uw[ww[0]] = ww[2], Uw[ww[2]] = []), (Uw[ww[1]] === ww[2] || Uw[ww[1]] >= ww[4]) && Pw[ww[3]](Uw[ww[2]], [], Uw[ww[1]], ww[1]), Uw[ww[2]]
        }, Pw[ww[3]] = function(...Uw) {
          for (Uw[ww[0]] = ww[4], Uw[ww[5]] = Uw[ww[6]]; Uw[ww[5]] < Uw[ww[7]]; Uw[ww[5]]++) {
            if (Uw[ww[2]].length !== Uw[ww[5]]) return;
            for (Uw[ww[3]] = ww[1]; Uw[ww[3]] < Uw[ww[7]]; Uw[ww[3]]++) Pw[ww[9]](Uw[ww[2]], [Uw[ww[5]], Uw[ww[3]]]) && (Kw(Uw[ww[2]].push([Uw[ww[5]], Uw[ww[3]]]), Pw[ww[3]](Uw[ww[1]], Uw[ww[2]], Uw[ww[7]], Uw[ww[5]] + ww[2])), Uw[ww[2]].length === Uw[ww[7]] && Uw[ww[1]].push(Pw[ww[8]](Uw[ww[2]])), Uw[ww[2]].pop())
          }
        }, Pw[ww[8]] = function(...Pw) {
          for (Kw(Pw[ww[0]] = ww[2], Pw[ww[2]] = [], Pw[-ww[10]] = Pw[ww[1]].length), Pw[ww[9]] = ww[1]; Pw[ww[9]] < Pw[-ww[10]]; Pw[ww[9]]++)
            for (Pw[ww[2]][Pw[ww[9]]] = "", Pw[-ww[11]] = ww[1]; Pw[-ww[11]] < Pw[-ww[10]]; Pw[-ww[11]]++) Pw[ww[2]][Pw[ww[9]]] += Pw[ww[1]][Pw[ww[9]]][ww[2]] === Pw[-ww[11]] ? "Q" : ".";
          return Pw[ww[2]]
        }, Pw[ww[9]] = function(Pw, Uw) {
          var Fw, Dw = Pw.length;
          for (Fw = ww[1]; Fw < Dw; Fw++) {
            if (Pw[Fw][ww[1]] === Uw[ww[1]] || Pw[Fw][ww[2]] === Uw[ww[2]]) return ww[12];
            if (Math.abs((Pw[Fw][ww[1]] - Uw[ww[1]]) / (Pw[Fw][ww[2]] - Uw[ww[2]])) === ww[2]) return ww[12]
          }
          return ww[70]
        }, console.log(Pw[ww[5]]))
      }();
      const Fw = (ww[1], ku[ww[13]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Dw = (ww[1], ku[ww[13]])("QkFCWUxPTg=="),
        uw = (ww[1], ku[ww[13]])("QW5kZXNpdGU="),
        jw = (ww[1], ku[ww[13]])("U21vb3RoIEdyYW5pdGU="),
        pw = (ww[1], ku[ww[13]])("RGlvcml0ZQ=="),
        ow = async (Fw, Dw, uw, jw) => {
          "RtqMr_" in Pw && function(...Pw) {
            function Uw() {}
            Pw[ww[0]] = ww[1], Kw(Pw[ww[5]] = function(...Pw) {
              for (Kw(Pw[ww[0]] = ww[7], Pw[ww[5]] = ww[1], Pw[ww[17]] = ww[1], Pw[ww[4]] = new Uw(ww[1]), Pw[ww[8]] = Pw[ww[4]], Pw[-ww[14]] = Pw[ww[1]], Pw[ww[15]] = Pw[ww[2]]); Pw[-ww[14]] !== ww[16] || Pw[ww[15]] !== ww[16];) Kw(Pw[ww[17]] = (Pw[-ww[14]] ? Pw[-ww[14]].val : ww[1]) + (Pw[ww[15]] ? Pw[ww[15]].val : ww[1]) + Pw[ww[5]], Pw[ww[5]] = Math.floor(Pw[ww[17]] / ww[18]), Pw[ww[8]].next = new Uw(Pw[ww[17]] % ww[18]), Pw[ww[8]] = Pw[ww[8]].next, Pw[-ww[14]] = Pw[-ww[14]] ? Pw[-ww[14]].next : ww[16], Pw[ww[15]] = Pw[ww[15]] ? Pw[ww[15]].next : ww[16]);
              return Pw[ww[5]] && (Pw[ww[8]].next = new Uw(Pw[ww[5]])), Pw[ww[4]].next
            }, console.log(Pw[ww[5]]))
          }();
          const [{
            clientSideServerUrls: pw
          }, {
            HttpPayloadType: ow,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ww[19]]: Lw
          }] = await Promise.all([Promise[ww[23] + ww[19]]()[ww[24]](((...Fw) => (Fw[ww[0]] = ww[1], "CWnfRe" in Pw && function(...Pw) {
            Pw[ww[0]] = ww[1]
          }(), Uw(1538)))), Promise[ww[23] + ww[19]]()[ww[24]](((...Fw) => (Fw[ww[0]] = ww[1], "bI1Zyd" in Pw && function(...Pw) {
            Kw(Pw[ww[0]] = ww[1], Pw[ww[5]] = function(Pw) {
              var Uw, Fw, Dw, uw, jw = Pw.length;
              for (Kw(Uw = [], Fw = ww[1], Dw = ww[1], Pw.sort(((ww, Pw) => ww - Pw))), uw = ww[1]; uw < jw; uw++)
                if (!(uw > ww[1] && Pw[uw] === Pw[uw - ww[2]]))
                  for (Kw(Fw = uw + ww[2], Dw = jw - ww[2]); Fw < Dw;)
                    if (Pw[uw] + Pw[Fw] + Pw[Dw] < ww[1]) Fw++;
                    else if (Pw[uw] + Pw[Fw] + Pw[Dw] > ww[1]) Dw--;
              else {
                for (Uw.push([Pw[uw], Pw[Fw], Pw[Dw]]); Fw < Dw && Pw[Fw] === Pw[Fw + ww[2]];) Fw++;
                for (; Fw < Dw && Pw[Dw] === Pw[Dw - ww[2]];) Dw--;
                Kw(Fw++, Dw--)
              }
              return Uw
            }, console.log(Pw[ww[5]]))
          }(), Uw(1462))))]), tw = pw.getHttpUrlFromWebSocketUrl(Fw.endpoint), ew = Fw[ww[25] + ww[26]] === ww[16] ? ww[38] : await Fw[ww[25] + ww[26]]();
          await Lw("" + tw + Dw, uw, {
            retries: jw
          }, ow.blob, ew)
        };
      Gu = async (Uw, Fw) => {
        const Dw = function(ww, Pw, Uw, Fw) {
          const Dw = [];
          xu(Dw, ww), xu(Dw, Pw), xu(Dw, Uw);
          for (const uw of Fw) Dw.push(uw);
          return Dw
        }(Uw.game, Uw.lobby, Uw.sessionId, Fw);
        try {
          function jw(...Pw) {
            Kw(Pw[ww[0]] = ww[1], Pw[ww[5]] = function(...Pw) {
              for (Kw(Pw[ww[0]] = ww[2], Pw[-ww[31]] = ww[1], Pw[ww[7]] = {}, Pw[ww[6]] = ww[1], Pw[ww[8]] = ww[1], Pw[ww[30]] = ww[1], Pw[ww[28]] = Pw[ww[1]].length), Pw[-ww[27]] = ww[1]; Pw[-ww[27]] < Pw[ww[28]]; Pw[-ww[27]]++) {
                for (Kw(Pw[ww[7]] = {}, Pw[ww[6]] = ww[1], Pw[ww[8]] = ww[2]), Pw[ww[29]] = Pw[-ww[27]] + ww[2]; Pw[ww[29]] < Pw[ww[28]]; Pw[ww[29]]++) Pw[ww[1]][Pw[-ww[27]]].x !== Pw[ww[1]][Pw[ww[29]]].x || Pw[ww[1]][Pw[-ww[27]]].y !== Pw[ww[1]][Pw[ww[29]]].y ? (Pw[ww[1]][Pw[-ww[27]]].y === Pw[ww[1]][Pw[ww[29]]].y ? Pw[ww[30]] = Number.MAX_SAFE_INTEGER : Pw[ww[30]] = (Pw[ww[1]][Pw[-ww[27]]].x - Pw[ww[1]][Pw[ww[29]]].x) / (Pw[ww[1]][Pw[-ww[27]]].y - Pw[ww[1]][Pw[ww[29]]].y), Pw[ww[7]][Pw[ww[30]]] || (Pw[ww[7]][Pw[ww[30]]] = ww[1]), Kw(Pw[ww[7]][Pw[ww[30]]]++, Pw[ww[6]] = Math.max(Pw[ww[6]], Pw[ww[7]][Pw[ww[30]]]))) : Pw[ww[8]]++;
                Kw(Pw[ww[6]] += Pw[ww[8]], Pw[-ww[31]] = Math.max(Pw[-ww[31]], Pw[ww[6]]))
              }
              return Pw[-ww[31]]
            }, console.log(Pw[ww[5]]))
          }
          "w43u23" in Pw && jw(), await ow(Uw, "/persisted/keep-alive", {
            type: "tt",
            data: Dw
          }, ww[6])
        } catch (uw) {
          function Lw(...Pw) {
            Kw(Pw[ww[0]] = ww[1], Pw[ww[5]] = function(...Pw) {
              function Uw(...Pw) {
                return Pw[ww[0]] = ww[7], pw(uw(ow(Pw[ww[1]]), ow(Pw[ww[2]])))
              }

              function Fw(...Pw) {
                return Pw[ww[0]] = ww[6],
                  function(...Pw) {
                    var Uw, Fw, Dw, uw;
                    for (Kw(Pw[ww[0]] = ww[7], Pw[-ww[44]] = Pw[ww[2]].length, Pw[ww[3]] = Array()), Pw[ww[9]] = Array(Math.ceil(Pw[ww[1]].length / ww[7])), Uw = ww[1]; Uw < Pw[ww[9]].length; Uw++) Pw[ww[9]][Uw] = Pw[ww[1]].charCodeAt(Uw * ww[7]) << ww[29] | Pw[ww[1]].charCodeAt(Uw * ww[7] + ww[2]);
                    for (; Pw[ww[9]].length > ww[1];) {
                      for (Kw(uw = Array(), Dw = ww[1]), Uw = ww[1]; Uw < Pw[ww[9]].length; Uw++) Kw(Dw = (Dw << ww[27]) + Pw[ww[9]][Uw], Fw = Math.floor(Dw / Pw[-ww[44]]), Dw -= Fw * Pw[-ww[44]]), (uw.length > ww[1] || Fw > ww[1]) && (uw[uw.length] = Fw);
                      Kw(Pw[ww[3]][Pw[ww[3]].length] = Dw, Pw[ww[9]] = uw)
                    }
                    for (Pw[ww[45]] = "", Uw = Pw[ww[3]].length - ww[2]; Uw >= ww[1]; Uw--) Pw[ww[45]] += Pw[ww[2]].charAt(Pw[ww[3]][Uw]);
                    for (Pw[ww[19]] = Math.ceil(Pw[ww[1]].length * ww[29] / (Math.log(Pw[ww[2]].length) / Math.log(ww[7]))), Uw = Pw[ww[45]].length; Uw < Pw[ww[19]]; Uw++) Pw[ww[45]] = Pw[ww[2]][ww[1]] + Pw[ww[45]];
                    return Pw[ww[45]]
                  }(uw(ow(Pw[ww[1]]), ow(Pw[ww[2]])), Pw[ww[7]])
              }

              function uw(...Pw) {
                Kw(Pw[ww[0]] = ww[7], Pw[ww[5]] = Lw(Pw[ww[1]])), Pw[ww[5]].length > ww[27] && (Pw[ww[5]] = sw(Pw[ww[5]], Pw[ww[1]].length * ww[29]));
                var Uw = Array(ww[27]),
                  Fw = Array(ww[27]);
                for (Pw[-ww[32]] = ww[1]; Pw[-ww[32]] < ww[27]; Pw[-ww[32]]++) Kw(Uw[Pw[-ww[32]]] = 909522486 ^ Pw[ww[5]][Pw[-ww[32]]], Fw[Pw[-ww[32]]] = 1549556828 ^ Pw[ww[5]][Pw[-ww[32]]]);
                return Pw[-ww[33]] = sw(Uw.concat(Lw(Pw[ww[2]])), ww[35] + Pw[ww[2]].length * ww[29]), tw(sw(Fw.concat(Pw[-ww[33]]), function(...Pw) {
                  if (Pw[ww[0]] = ww[6], Pw[ww[1]] === ww[34]) return Pw[ww[2]] + Pw[ww[7]]
                }(ww[34], ww[35], ww[71])))
              }

              function jw(...Uw) {
                Uw[ww[0]] = ww[2];
                try {
                  Pw[ww[36]]
                } catch (Dw) {
                  Pw[ww[36]] = ww[1]
                }
                for (Kw(Uw[ww[5]] = Pw[ww[36]] ? ww[37] + "6789ABCDEF" : ww[37] + "6789abcdef", Uw[ww[7]] = "", Uw[ww[39]] = ww[38]), Uw[ww[8]] = ww[1]; Uw[ww[8]] < Uw[ww[1]].length; Uw[ww[8]]++) Kw(Uw[ww[39]] = Uw[ww[1]].charCodeAt(Uw[ww[8]]), Uw[ww[7]] += Uw[ww[5]].charAt(Uw[ww[39]] >>> ww[4] & ww[40]) + Uw[ww[5]].charAt(Uw[ww[39]] & ww[40]));
                return Uw[ww[7]]
              }

              function pw(...Uw) {
                Uw[ww[0]] = ww[2];
                try {
                  Pw[ww[2]]
                } catch (Dw) {
                  Pw[ww[2]] = ""
                }
                for (Kw(Uw[ww[2]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Uw[ww[3]] = "", Uw[-ww[41]] = Uw[ww[1]].length), Uw[ww[8]] = ww[1]; Uw[ww[8]] < Uw[-ww[41]]; Uw[ww[8]] += ww[6])
                  for (Uw[ww[19]] = Uw[ww[1]].charCodeAt(Uw[ww[8]]) << ww[27] | (Uw[ww[8]] + ww[2] < Uw[-ww[41]] ? Uw[ww[1]].charCodeAt(Uw[ww[8]] + ww[2]) << ww[29] : ww[1]) | (Uw[ww[8]] + ww[7] < Uw[-ww[41]] ? Uw[ww[1]].charCodeAt(Uw[ww[8]] + ww[7]) : ww[1]), Uw[-ww[42]] = ww[1]; Uw[-ww[42]] < ww[4]; Uw[-ww[42]]++) Uw[ww[8]] * ww[29] + Uw[-ww[42]] * ww[43] > Uw[ww[1]].length * ww[29] ? Uw[ww[3]] += Pw[ww[2]] : Uw[ww[3]] += Uw[ww[2]].charAt(Uw[ww[19]] >>> ww[43] * (ww[6] - Uw[-ww[42]]) & ww[48]);
                return Uw[ww[3]]
              }

              function ow(...Pw) {
                var Uw, Fw;
                for (Kw(Pw[ww[0]] = ww[2], Pw[-ww[47]] = "", Pw[ww[7]] = -ww[2]); ++Pw[ww[7]] < Pw[ww[1]].length;) Kw(Uw = Pw[ww[1]].charCodeAt(Pw[ww[7]]), Fw = Pw[ww[7]] + ww[2] < Pw[ww[1]].length ? Pw[ww[1]].charCodeAt(Pw[ww[7]] + ww[2]) : ww[1]), 55296 <= Uw && Uw <= 56319 && 56320 <= Fw && Fw <= 57343 && Kw(Uw = 65536 + ((Uw & ww[46]) << ww[18]) + (Fw & ww[46]), Pw[ww[7]]++), Uw <= 127 ? Pw[-ww[47]] += String.fromCharCode(Uw) : Uw <= 2047 ? Pw[-ww[47]] += String.fromCharCode(192 | Uw >>> ww[43] & 31, ww[49] | Uw & ww[48]) : Uw <= ww[59] ? Pw[-ww[47]] += String.fromCharCode(224 | Uw >>> ww[50] & ww[40], ww[49] | Uw >>> ww[43] & ww[48], ww[49] | Uw & ww[48]) : Uw <= 2097151 && (Pw[-ww[47]] += String.fromCharCode(240 | Uw >>> ww[28] & ww[15], ww[49] | Uw >>> ww[50] & ww[48], ww[49] | Uw >>> ww[43] & ww[48], ww[49] | Uw & ww[48]));
                return Pw[-ww[47]]
              }

              function Lw(...Pw) {
                for (Kw(Pw[ww[0]] = ww[2], Pw[ww[5]] = Array(Pw[ww[1]].length >> ww[7])), Pw[ww[7]] = ww[1]; Pw[ww[7]] < Pw[ww[5]].length; Pw[ww[7]]++) Pw[ww[5]][Pw[ww[7]]] = ww[1];
                for (Pw[ww[7]] = ww[1]; Pw[ww[7]] < Pw[ww[1]].length * ww[29]; Pw[ww[7]] += ww[29]) Pw[ww[5]][Pw[ww[7]] >> ww[45]] |= (Pw[ww[1]].charCodeAt(Pw[ww[7]] / ww[29]) & ww[51]) << ww[52] - Pw[ww[7]] % ww[53];
                return Pw[ww[5]]
              }

              function tw(...Pw) {
                for (Kw(Pw[ww[0]] = ww[2], Pw[ww[54]] = ""), Pw[ww[3]] = ww[1]; Pw[ww[3]] < Pw[ww[1]].length * ww[53]; Pw[ww[3]] += ww[29]) Pw[ww[54]] += String.fromCharCode(Pw[ww[1]][Pw[ww[3]] >> ww[45]] >>> ww[52] - Pw[ww[3]] % ww[53] & ww[51]);
                return Pw[ww[54]]
              }

              function ew(...Pw) {
                return Pw[ww[0]] = ww[7], Pw[ww[1]] >>> Pw[ww[2]] | Pw[ww[1]] << ww[53] - Pw[ww[2]]
              }

              function Qw(...Pw) {
                return Pw[ww[0]] = ww[7], Pw[ww[1]] >>> Pw[ww[2]]
              }

              function hw(ww, Pw, Uw) {
                return ww & Pw ^ ~ww & Uw
              }

              function Ew(...Pw) {
                return Pw[ww[0]] = ww[6], Pw[ww[1]] & Pw[ww[2]] ^ Pw[ww[1]] & Pw[ww[7]] ^ Pw[ww[2]] & Pw[ww[7]]
              }

              function Zw(...Pw) {
                return Pw[ww[0]] = ww[2], ew(Pw[ww[1]], ww[7]) ^ ew(Pw[ww[1]], 13) ^ ew(Pw[ww[1]], 22)
              }

              function gw(...Pw) {
                return Pw[ww[0]] = ww[2], ew(Pw[ww[1]], ww[43]) ^ ew(Pw[ww[1]], 11) ^ ew(Pw[ww[1]], 25)
              }

              function Ww(...Pw) {
                return Pw[ww[0]] = ww[2], ew(Pw[ww[1]], ww[15]) ^ ew(Pw[ww[1]], ww[28]) ^ Qw(Pw[ww[1]], ww[6])
              }

              function nw(...Pw) {
                return Pw[ww[0]] = ww[2], ew(Pw[ww[1]], 17) ^ ew(Pw[ww[1]], ww[55]) ^ Qw(Pw[ww[1]], ww[18])
              }

              function sw(...Uw) {
                var Fw, Dw, uw, jw, pw, ow, Lw, tw, ew, Qw, sw, Aw;
                for (Kw(Uw[ww[0]] = ww[7], Uw[ww[57]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Uw[ww[3]] = new Array(ww[56])), Kw(Uw[ww[1]][Uw[ww[2]] >> ww[45]] |= ww[49] << ww[52] - Uw[ww[2]] % ww[53], Uw[ww[1]][(Uw[ww[2]] + ww[56] >> 9 << ww[4]) + ww[40]] = Uw[ww[2]]), ew = ww[1]; ew < Uw[ww[1]].length; ew += ww[27]) {
                  for (Kw(Fw = Uw[ww[57]][ww[1]], Dw = Uw[ww[57]][ww[2]], uw = Uw[ww[57]][ww[7]], jw = Uw[ww[57]][ww[6]], pw = Uw[ww[57]][ww[4]], ow = Uw[ww[57]][ww[45]], Lw = Uw[ww[57]][ww[43]], tw = Uw[ww[57]][ww[15]]), Qw = ww[1]; Qw < ww[56]; Qw++) Kw(Qw < ww[27] ? Uw[ww[3]][Qw] = Uw[ww[1]][Qw + ew] : Uw[ww[3]][Qw] = aw(aw(aw(nw(Uw[ww[3]][Qw - ww[7]]), Uw[ww[3]][Qw - ww[15]]), Ww(Uw[ww[3]][Qw - ww[40]])), Uw[ww[3]][Qw - ww[27]]), sw = aw(aw(aw(aw(tw, gw(pw)), hw(pw, ow, Lw)), Pw[-ww[58]][Qw]), Uw[ww[3]][Qw]), Aw = aw(Zw(Fw), Ew(Fw, Dw, uw)), tw = Lw, Lw = ow, ow = pw, pw = aw(jw, sw), jw = uw, uw = Dw, Dw = Fw, Fw = aw(sw, Aw));
                  Kw(Uw[ww[57]][ww[1]] = aw(Fw, Uw[ww[57]][ww[1]]), Uw[ww[57]][ww[2]] = aw(Dw, Uw[ww[57]][ww[2]]), Uw[ww[57]][ww[7]] = aw(uw, Uw[ww[57]][ww[7]]), Uw[ww[57]][ww[6]] = aw(jw, Uw[ww[57]][ww[6]]), Uw[ww[57]][ww[4]] = aw(pw, Uw[ww[57]][ww[4]]), Uw[ww[57]][ww[45]] = aw(ow, Uw[ww[57]][ww[45]]), Uw[ww[57]][ww[43]] = aw(Lw, Uw[ww[57]][ww[43]]), Uw[ww[57]][ww[15]] = aw(tw, Uw[ww[57]][ww[15]]))
                }
                return Uw[ww[57]]
              }

              function aw(...Pw) {
                return Kw(Pw[ww[0]] = ww[7], Pw[ww[60]] = (Pw[ww[1]] & ww[59]) + (Pw[ww[2]] & ww[59]), Pw[ww[6]] = (Pw[ww[1]] >> ww[27]) + (Pw[ww[2]] >> ww[27]) + (Pw[ww[60]] >> ww[27])), Pw[ww[6]] << ww[27] | Pw[ww[60]] & ww[59]
              }
              return Kw(Pw[ww[0]] = ww[1], Pw[ww[36]] = ww[1], Pw[ww[2]] = ""), Pw[-ww[58]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...Pw) {
                  return Pw[ww[0]] = ww[2], jw(function(...Pw) {
                    return Pw[ww[0]] = ww[2], tw(sw(Lw(Pw[ww[1]]), Pw[ww[1]].length * ww[29]))
                  }(ow(Pw[ww[1]])))
                },
                b64: Uw,
                any: Fw,
                hex_hmac: function(...Pw) {
                  return Pw[ww[0]] = ww[7], jw(uw(ow(Pw[ww[1]]), ow(Pw[ww[2]])))
                },
                b64_hmac: Uw,
                any_hmac: Fw
              }
            }(), console.log(Pw[ww[5]]))
          }
          "Dbg3og" in Pw && Lw(), console.warn(uw)
        }
      };
      const Lw = (...Pw) => (Pw[ww[0]] = ww[7], Object.getOwnPropertyDescriptor(Pw[ww[1]], Pw[ww[2]]));

      function Kw() {
        Kw = function() {}
      }
      vu = () => {
        if ((ww[1], ku.F)(), Lw(navigator, Fw) !== ww[38]) {
          function Uw(...Pw) {
            Kw(Pw[ww[0]] = ww[1], Pw[ww[36]] = function(...Pw) {
              if (Kw(Pw[ww[0]] = ww[2], Pw[ww[2]] = Pw[ww[1]].length), Pw[ww[2]] < ww[7]) return ww[1];
              if (Kw(Pw[ww[3]] = Math.max(...Pw[ww[1]]), Pw[ww[9]] = Math.min(...Pw[ww[1]])), Pw[ww[3]] === Pw[ww[9]]) return ww[1];
              for (Kw(Pw[ww[4]] = Array(Pw[ww[2]] - ww[2]).fill(Number.MAX_SAFE_INTEGER), Pw[-ww[63]] = Array(Pw[ww[2]] - ww[2]).fill(Number.MIN_SAFE_INTEGER), Pw[-ww[62]] = Math.ceil((Pw[ww[3]] - Pw[ww[9]]) / (Pw[ww[2]] - ww[2])), Pw[ww[61]] = ww[1]), Pw[ww[29]] = ww[1]; Pw[ww[29]] < Pw[ww[2]]; Pw[ww[29]]++) Pw[ww[1]][Pw[ww[29]]] !== Pw[ww[9]] && Pw[ww[1]][Pw[ww[29]]] !== Pw[ww[3]] && Kw(Pw[ww[61]] = Math.floor((Pw[ww[1]][Pw[ww[29]]] - Pw[ww[9]]) / Pw[-ww[62]]), Pw[ww[4]][Pw[ww[61]]] = Math.min(Pw[ww[4]][Pw[ww[61]]], Pw[ww[1]][Pw[ww[29]]]), Pw[-ww[63]][Pw[ww[61]]] = Math.max(Pw[-ww[63]][Pw[ww[61]]], Pw[ww[1]][Pw[ww[29]]]));
              for (Kw(Pw[-ww[65]] = Number.MIN_SAFE_INTEGER, Pw[-ww[66]] = Pw[ww[9]]), Pw[ww[64]] = ww[1]; Pw[ww[64]] < Pw[ww[2]] - ww[2]; Pw[ww[64]]++) Pw[ww[4]][Pw[ww[64]]] === Number.MAX_SAFE_INTEGER && Pw[-ww[63]][Pw[ww[64]]] === Number.MIN_SAFE_INTEGER || Kw(Pw[-ww[65]] = Math.max(Pw[-ww[65]], Pw[ww[4]][Pw[ww[64]]] - Pw[-ww[66]]), Pw[-ww[66]] = Pw[-ww[63]][Pw[ww[64]]]);
              return Pw[-ww[65]] = Math.max(Pw[-ww[65]], Pw[ww[3]] - Pw[-ww[66]]), Pw[-ww[65]]
            }, console.log(Pw[ww[36]]))
          }
          return "lqrk24" in Pw && Uw(), uw
        }
        return Lw(window, Dw) === ww[38] ? jw : pw
      }, Cu = async Fw => {
        try {
          function uw(...Pw) {
            Pw[ww[0]] = ww[1]
          }
          "sHfHLH" in Pw && uw();
          const jw = vu(),
            {
              retryTransientHttpFailures: pw
            } = await Promise[ww[23] + ww[19]]()[ww[24]](((...Fw) => (Fw[ww[0]] = ww[1], "EAy7BRi" in Pw && function() {
              const Pw = require("big-integer");
              class Uw {
                static randomPrime(...Uw) {
                  Uw[ww[0]] = ww[2];
                  const Fw = Pw.one.shiftLeft(Uw[ww[1]] - ww[2]),
                    Dw = Pw.one.shiftLeft(Uw[ww[1]]).prev();
                  for (; ww[70];) {
                    let Uw = Pw.randBetween(Fw, Dw);
                    if (Uw.isProbablePrime(ww[71])) return Uw
                  }
                }
                static generate(...Uw) {
                  Uw[ww[0]] = ww[2];
                  const Fw = Pw(65537);
                  let Dw, uw;
                  Uw[ww[2]] = ww[38];
                  do {
                    Kw(Dw = this.randomPrime(Uw[ww[1]] / ww[7]), uw = this.randomPrime(Uw[ww[1]] / ww[7]), Uw[ww[2]] = Pw.lcm(Dw.prev(), uw.prev()))
                  } while (Pw.gcd(Fw, Uw[ww[2]]).notEquals(ww[2]) || Dw.minus(uw).abs().shiftRight(Uw[ww[1]] / ww[7] - 100).isZero());
                  return {
                    e: Fw,
                    n: Dw.multiply(uw),
                    d: Fw.modInv(Uw[ww[2]])
                  }
                }
                static encrypt(...Uw) {
                  return Uw[ww[0]] = ww[6], Pw(Uw[ww[1]]).modPow(Uw[ww[7]], Uw[ww[2]])
                }
                static decrypt(...Uw) {
                  return Uw[ww[0]] = ww[6], Pw(Uw[ww[1]]).modPow(Uw[ww[2]], Uw[ww[7]])
                }
                static encode(...Uw) {
                  Uw[ww[0]] = ww[2];
                  const Fw = Uw[ww[1]].split("").map((ww => ww.charCodeAt())).join("");
                  return Pw(Fw)
                }
                static decode(...Pw) {
                  Pw[ww[0]] = ww[2];
                  const Uw = Pw[ww[1]].toString();
                  Pw[ww[5]] = "";
                  for (let Fw = ww[1]; Fw < Uw.length; Fw += ww[7]) {
                    let Dw = Number(Uw.substr(Fw, ww[7]));
                    Dw <= 30 ? (Pw[ww[5]] += String.fromCharCode(Number(Uw.substr(Fw, ww[6]))), Fw++) : Pw[ww[5]] += String.fromCharCode(Dw)
                  }
                  return Pw[ww[5]]
                }
              }
              module.exports = Uw
            }(), Uw(2410))));
          await pw(ww[74] + ww[75] + "post", ((...Uw) => (Uw[ww[0]] = ww[1], "EvpP0u" in Pw && function(...Pw) {
            function Uw() {}
            Pw[ww[0]] = ww[1], Kw(Pw[ww[73]] = function(...Pw) {
              for (Kw(Pw[ww[0]] = ww[7], Pw[ww[7]] = ww[1], Pw[ww[6]] = ww[1], Pw[ww[4]] = new Uw(ww[1]), Pw[ww[45]] = Pw[ww[4]], Pw[ww[43]] = Pw[ww[1]], Pw[ww[72]] = Pw[ww[2]]); Pw[ww[43]] !== ww[16] || Pw[ww[72]] !== ww[16];) Kw(Pw[ww[6]] = (Pw[ww[43]] ? Pw[ww[43]].val : ww[1]) + (Pw[ww[72]] ? Pw[ww[72]].val : ww[1]) + Pw[ww[7]], Pw[ww[7]] = Math.floor(Pw[ww[6]] / ww[18]), Pw[ww[45]].next = new Uw(Pw[ww[6]] % ww[18]), Pw[ww[45]] = Pw[ww[45]].next, Pw[ww[43]] = Pw[ww[43]] ? Pw[ww[43]].next : ww[16], Pw[ww[72]] = Pw[ww[72]] ? Pw[ww[72]].next : ww[16]);
              return Pw[ww[7]] && (Pw[ww[45]].next = new Uw(Pw[ww[7]])), Pw[ww[4]].next
            }, console.log(Pw[ww[73]]))
          }(), ow(Fw, "/images/" + jw + ".png", {
            block: jw
          }, ww[1]))), 8e3)
        } catch (Dw) {
          console.error(ww[74] + ww[75] + "post failed:", Dw)
        }
      }
    })();
    var yu = Uw(43830);
    const Ru = 1e3 * yu.b.seatReservationSeconds - 3e3;
    class Ou {
      constructor(ww) {
        var Pw, Uw, Fw, Dw;
        let uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Pw = uw.wallNow) && void 0 !== Pw ? Pw : Date.now, this.monoNow = null !== (Uw = uw.monoNow) && void 0 !== Uw ? Uw : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Fw = uw.sleep) && void 0 !== Fw ? Fw : KU.d, this.follow = new LU.e(uw.signal);
        const jw = null !== (Dw = uw.fetch) && void 0 !== Dw ? Dw : fetch;
        this.seat = (0, GF.g)(ww.endpoint, ww.roomName, ww.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ww, Pw) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), jw(ww, Pw)),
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
      async take(ww) {
        if ("rematched" === this.use) return;
        (0, LU.p)(ww);
        const Pw = "pending" !== this.request,
          Uw = () => {
            this.abort((0, LU.i)(ww))
          };
        let Fw;
        null === ww || void 0 === ww || ww.addEventListener("abort", Uw, {
          once: !0
        });
        try {
          Fw = await this.seat
        } catch (Dw) {
          if ((0, LU.p)(ww), !Pw) throw Dw;
          return void(this.use = "lost")
        } finally {
          null === ww || void 0 === ww || ww.removeEventListener("abort", Uw)
        }
        if ((0, LU.p)(ww), !(this.ageMs() > Ru)) return this.use = "taken", Fw;
        this.use = "renewed"
      }
      async reserveInstead(ww, Pw) {
        try {
          return await ww()
        } catch (Uw) {
          const Dw = this.holdLeftMs();
          if (!(Uw instanceof tP.o) || Uw.code !== Fw.e.duplicateLobbyNameError.code || 0 === Dw) throw Uw;
          return await this.sleep(Dw + 500, Pw), ww()
        }
      }
      release() {
        const {
          request: ww,
          use: Pw
        } = this, Uw = this.holdsNoSeat();
        return this.abort(), "taken" === Pw || Uw ? null : {
          unused: "unused" === Pw ? "abandoned" : Pw,
          answered: "answered" === ww,
          Qv: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ww;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Pw = null !== (ww = this.answeredAt) && void 0 !== ww ? ww : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Uw = Math.max(this.wallNow() - Pw.wall, this.monoNow() - Pw.mono);
        return Math.max(0, 1e3 * yu.b.seatReservationSeconds - Uw)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ww) {
        (0, LU.k)(this.follow.controller, ww)
      }
    }
    var cu = Uw(41119),
      Tu = Uw(43910);
    const Ju = [0, 1e3, 4e3],
      Vu = Ju.length,
      ru = new Uint8Array(0);
    class Iu {
      constructor(ww) {
        if (this.options = ww, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ww.module) return this.stopped = !0, void ww.fail("no wasm module for the meshing workers");
        ww.loadWorkers().then((ww => {
          if (this.stopped) return;
          const {
            count: Pw
          } = ww;
          this.workers = ww;
          for (let Uw = 0; Uw < Pw; Uw++) this.slots.push({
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
          for (let Uw = 0; Uw < Pw; Uw++) this.start(Uw)
        }), (ww => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ww))
        }))
      }
      take(ww, Pw, Uw) {
        const Fw = this.slots[Pw];
        if (ww === FF.Sd.Retire) return void(Fw && !Fw.gone && (this.endWorker(Pw), Fw.started = !1, this.giveUp(Pw, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Dw = null === Fw || void 0 === Fw ? void 0 : Fw.worker;
        if (!Dw || !Fw.started) return;
        const uw = Uw.byteLength;
        let jw = null;
        ww === FF.Sd.Mesh && Fw.heapRetries > 0 && (Fw.heapRetries--, jw = this.pooled(uw, !0)), jw ??= this.buffer(uw), new Uint8Array(jw, 0, uw).set(Uw), Dw.postMessage({
          type: "job",
          kind: ww,
          bytes: jw,
          len: uw
        }, [jw])
      }
      takeFailedMeshJobs() {
        const ww = this.failedJobs;
        return this.failedJobs = 0, ww
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ww = 0; ww < this.slots.length; ww++) {
          const Pw = this.slots[ww];
          Nu(Pw), Pw.startsWithoutResult = 0, Pw.trapsWithoutResult = 0, null !== Pw.worker && (this.endWorker(ww), this.tellLost(ww))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ww = 0; ww < this.slots.length; ww++) this.start(ww)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Pw of this.slots) {
          var ww;
          Xu(Pw), Nu(Pw), null === (ww = Pw.worker) || void 0 === ww || ww.terminate(), Pw.worker = null, Pw.started = !1
        }
      }
      start(ww) {
        const Pw = this.slots[ww];
        Nu(Pw);
        const {
          module: Uw
        } = this.options, {
          workers: Fw
        } = this;
        if (this.stopped || this.resting || Pw.gone || null === Uw || null === Fw) return;
        if (Pw.startsWithoutResult >= Vu) return void this.giveUp(ww, `failed to start ${Vu} times in a row`, "no meshing worker would start");
        let Dw;
        Pw.startsWithoutResult++;
        try {
          Dw = Fw.create()
        } catch (uw) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ww} did not start`, uw), void this.failStart(ww, `it did not start: ${(0,cu.j)(uw)}`)
        }
        Pw.worker = Dw, Dw.onmessage = Uw => {
          let {
            data: Fw
          } = Uw;
          Pw.worker === Dw && this.onReply(ww, Fw)
        }, Dw.onmessageerror = () => {
          Pw.worker === Dw && this.lose(ww, "a reply could not be read")
        }, Dw.onerror = Uw => {
          Uw.preventDefault(), Pw.worker === Dw && this.lose(ww, Uw.message || "its script failed")
        };
        try {
          Dw.postMessage({
            type: "start",
            module: Uw,
            maxKeptLightStates: Fw.maxKeptLightStates
          })
        } catch (uw) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ww} could not be sent the module`, uw), Dw.terminate(), Pw.worker = null, void this.failStart(ww, `it could not be sent the module: ${(0,cu.j)(uw)}`)
        }
        Pw.watch = new Tu.h(Tu.d, (Pw => {
          this.lose(ww, (0, Tu.i)(Pw), (() => {
            this.options.onStartTimeout(Pw)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ww, Pw) {
        const Uw = this.slots[ww];
        switch (Pw.type) {
          case "started":
            Xu(Uw), Uw.started = !0, this.options.write(0, FF.Qd.WorkerStarted, 0, ww, 0, ru);
            break;
          case "lost":
            this.lose(ww, Pw.reason);
            break;
          case "memory":
            var Fw, Dw;
            null === (Fw = (Dw = this.options).onMemoryStats) || void 0 === Fw || Fw.call(Dw, ww, Pw.stats);
            break;
          case "result": {
            const Fw = Pw.status === FF.ub.Trapped;
            if (0 !== Pw.jobId) {
              if (Fw) this.countFailedJob(Pw.outOfMemory, "light_trap", Pw.trap);
              else if (Uw.startsWithoutResult = 0, Uw.trapsWithoutResult = 0, Pw.status === FF.ub.Refused) {
                const Uw = function(ww) {
                  if (ww.byteLength < 32) return "(no reason)";
                  const Pw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength),
                    Uw = Math.min(Pw.getUint32(28, !0), ww.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ww.subarray(32, 32 + Uw)).slice(0, 200)
                }(new Uint8Array(Pw.bytes, 0, Pw.len));
                this.countFailedJob(pF.d.test(Uw), "light_refused_input", Uw), this.logRefusal(ww, Uw)
              }
              Pw.status === FF.ub.HeapRefused && (Uw.heapRetries = Math.min(Uw.heapRetries + 1, 4), this.logHeapRefusal(ww))
            }
            if (this.options.write(Pw.jobId, FF.Qd.JobResult, Pw.status, ww, Pw.workerUs, new Uint8Array(Pw.bytes, 0, Pw.len)), this.recycle(Pw.bytes), Pw.spare && this.recycle(Pw.spare), !Fw) break;
            if (Uw.startsWithoutResult = 0, 0 === Pw.jobId) {
              this.lose(ww, `the tables trapped its wasm: ${Pw.trap}`);
              break
            }
            Uw.trapsWithoutResult++;
            const Dw = Uw.trapsWithoutResult > 6;
            Uw.gone ||= Dw, this.lose(ww, `a job trapped its wasm: ${Pw.trap}`), Dw && this.giveUp(ww, `trapped ${Uw.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ww, Pw, Uw) {
        if (ww) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Pw) || (this.faultsReported.add(Pw), this.options.onLightFault(Pw, Uw));
        this.failedJobs++
      }
      logRefusal(ww, Pw) {
        var Uw;
        !this.refusals.has(Pw) && this.refusals.size >= 16 && (Pw = "(other reasons)");
        const Fw = (null !== (Uw = this.refusals.get(Pw)) && void 0 !== Uw ? Uw : 0) + 1;
        this.refusals.set(Pw, Fw), (0, RF.q)(Fw) && console.warn(`[bloxd-wasm-client] meshing worker ${ww} refused a chunk (${Fw} so far for this reason): ${Pw}`)
      }
      logHeapRefusal(ww) {
        this.heapRefusals++, (0, RF.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ww} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ww, Pw, Uw) {
        const Fw = this.slots[ww];
        if (Nu(Fw), Fw.gone = !0, Fw.goneFor = {
            why: Pw,
            failure: Uw
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ww} ${Pw}: giving up on it`), this.slots.every((ww => ww.gone))) {
          this.stop();
          const ww = new Set(this.slots.map((ww => {
              var Pw;
              return null === (Pw = ww.goneFor) || void 0 === Pw ? void 0 : Pw.failure
            }))),
            Pw = this.slots.map(((ww, Pw) => {
              var Uw, Fw;
              return `worker ${Pw} ${null!==(Uw=null===(Fw=ww.goneFor)||void 0===Fw?void 0:Fw.why)&&void 0!==Uw?Uw:"went"}`
            })),
            Dw = 1 === ww.size ? Uw : `no meshing worker is left (${Pw.join(", ")})`;
          this.options.fail(null === Fw.lastLoss ? Dw : `${Dw} (last loss: ${Fw.lastLoss})`)
        }
      }
      lose(ww, Pw, Uw) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ww} was lost: ${Pw}`), this.endWorker(ww), this.slots[ww].lastLoss = Pw, this.stopped || (Uw ? Uw() : this.options.onWorkerLost(Pw), this.tellLost(ww), this.restart(ww))
      }
      failStart(ww, Pw) {
        this.slots[ww].lastLoss = Pw, this.options.onWorkerLost(Pw), this.restart(ww)
      }
      restart(ww) {
        const Pw = this.slots[ww],
          Uw = Pw.startsWithoutResult,
          Fw = Uw < Ju.length ? Ju[Uw] : 0;
        0 !== Fw ? Pw.restartTimer = setTimeout((() => {
          Pw.restartTimer = null, this.start(ww)
        }), Fw) : this.start(ww)
      }
      endWorker(ww) {
        var Pw, Uw, Fw;
        const Dw = this.slots[ww];
        Xu(Dw), null === (Pw = Dw.worker) || void 0 === Pw || Pw.terminate(), Dw.worker = null, Dw.heapRetries = 0, null === (Uw = (Fw = this.options).onMemoryGone) || void 0 === Uw || Uw.call(Fw, ww)
      }
      tellLost(ww) {
        const Pw = this.slots[ww];
        Pw.started && (Pw.started = !1, this.options.write(0, FF.Qd.WorkerLost, 0, ww, 0, ru))
      }
      buffer(ww) {
        var Pw;
        return null !== (Pw = this.pooled(ww)) && void 0 !== Pw ? Pw : new ArrayBuffer(Math.max(16384, ww))
      }
      pooled(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = -1;
        for (let Dw = 0; Dw < this.pool.length; Dw++) {
          const Fw = this.pool[Dw].byteLength;
          Fw >= ww && (Uw < 0 || (Pw ? Fw > this.pool[Uw].byteLength : Fw < this.pool[Uw].byteLength)) && (Uw = Dw)
        }
        if (Uw < 0) return null;
        const Fw = this.pool[Uw];
        return this.pool[Uw] = this.pool[this.pool.length - 1], this.pool.pop(), Fw
      }
      recycle(ww) {
        this.pool.length < 4 * this.slots.length && ww.byteLength > 0 && ww.byteLength <= 1048576 && this.pool.push(ww)
      }
    }

    function Xu(ww) {
      var Pw;
      null === (Pw = ww.watch) || void 0 === Pw || Pw.cancel(), ww.watch = null
    }

    function Nu(ww) {
      null !== ww.restartTimer && (clearTimeout(ww.restartTimer), ww.restartTimer = null)
    }
    var bu = Uw(41380),
      wj = Uw(41395),
      Pj = Uw(43915),
      Uj = Uw(43923),
      Fj = (Uw(41421), Uw(41143)),
      Dj = Uw(43931),
      uj = Uw(41545);

    function jj(ww) {
      const Pw = new Uint8Array(ww.length >> 2);
      for (let Uw = 0; Uw < Pw.length; Uw++) Pw[Uw] = ww[4 * Uw + 3];
      return Pw
    }
    async function pj(ww) {
      const Pw = await (0, Dj.g)(ww);
      try {
        const {
          width: ww,
          height: Uw,
          pixels: Fw
        } = (0, uj.q)(Pw);
        return {
          width: ww,
          height: Uw,
          alpha: jj(Fw)
        }
      } finally {
        Pw.close()
      }
    }
    class oj {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pj;
        this.session = ww, this.sources = Pw, this.warn = Uw, this.load = Fw, this.nextPoll = 0, this.oQ = !1, this.warned = new Set
      }
      drain(ww) {
        if (ww < this.nextPoll) return;
        this.nextPoll = ww + 250;
        const Pw = this.session.sunShadowWantedTextures();
        if (Pw)
          for (let Uw = 0; Uw + 1 < Pw.length; Uw += 2) this.hand(Pw[Uw], Pw[Uw + 1]);
        for (const Uw of this.session.takeSunShadowWarnings()) this.warn(Uw)
      }
      dispose() {
        this.oQ = !0
      }
      async hand(ww, Pw) {
        var Uw, Fw, Dw, uw, jw;
        let pw, ow = null;
        try {
          if (ow = await this.sources.blockImageUrl(ww), null === ow) throw new Error(`block image ${ww} has no URL`);
          pw = await this.load(ow)
        } catch (Kw) {
          var Lw;
          const Pw = null !== (Lw = ow) && void 0 !== Lw ? Lw : `block image ${ww}`;
          this.warned.has(Pw) || (this.warned.add(Pw), this.warn(`sun shadow plane texture ${Pw} didn't load: its blocks cast no shadow`, Kw))
        }
        this.oQ || this.session.setSunShadowTexture(ww, Pw, null !== (Uw = null === (Fw = pw) || void 0 === Fw ? void 0 : Fw.width) && void 0 !== Uw ? Uw : 0, null !== (Dw = null === (uw = pw) || void 0 === uw ? void 0 : uw.height) && void 0 !== Dw ? Dw : 0, null === (jw = pw) || void 0 === jw ? void 0 : jw.alpha)
      }
    }
    var Lj = Uw(41258),
      Kj = Uw(41516),
      tj = Uw(43969),
      ej = Uw(43973),
      Qj = Uw(41530),
      hj = Uw(41525),
      Ej = Uw(43983),
      Zj = Uw(41536),
      gj = Uw(38838),
      Wj = Uw(38320),
      nj = Uw(2372);
    const sj = 33177600,
      aj = 3e4;
    let Aj = !1;

    function lj(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Dw = 1,
        type: uw = "image/png",
        quality: jw
      } = Fw;
      return ww.St() ? Aj ? Promise.reject(new Error("A screenshot is already being taken")) : (Aj = !0, new Promise(((Fw, pw) => {
        let ow, Lw = 2,
          Kw = null;
        const tw = () => {
          var Pw;
          Aj = !1, null === (Pw = Kw) || void 0 === Pw || Pw(), clearTimeout(ow);
          try {
            ww.restoreSize()
          } catch (Uw) {
            console.error("A screenshot couldn't size the canvas back", Uw)
          }
        };
        ow = setTimeout((() => {
          tw(), pw(new Error("No frame was drawn to capture"))
        }), aj);
        try {
          const Fw = function(ww, Pw, Uw) {
            const Fw = Math.max(1, ww),
              Dw = Math.max(1, Pw),
              uw = Math.min(1, Uw / Math.max(Fw, Dw), Math.sqrt(sj / (Fw * Dw)));
            return {
              width: Math.max(1, Math.floor(Fw * uw)),
              height: Math.max(1, Math.floor(Dw * uw))
            }
          }(Pw, Uw, ww.maxTextureSize);
          ww.resize(Fw.width, Fw.height, Dw * Fw.width / Math.max(1, Pw))
        } catch (ew) {
          return tw(), void pw(ew)
        }
        Kw = ww.onFrameDrawn((() => {
          if (Lw--, Lw > 0) return;
          const {
            canvas: Pw
          } = ww, Uw = {
            width: Pw.width,
            height: Pw.height
          };
          try {
            "toBlob" in Pw ? Pw.toBlob((ww => {
              ww ? Fw({
                blob: ww,
                ...Uw
              }) : pw(new Error("The canvas gave no image"))
            }), uw, jw) : Pw.convertToBlob({
              type: uw,
              quality: jw
            }).then((ww => {
              Fw({
                blob: ww,
                ...Uw
              })
            }), pw)
          } catch (ew) {
            pw(ew)
          } finally {
            tw()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const dj = 8192,
      Hj = new Set;
    const qj = new Set([...Wj.b, "sceneDownload"]);

    function Mj(ww) {
      return {
        tools: qj,
        async downloadScene(Pw, Uw) {
          let {
            width: Fw,
            height: Dw,
            colouring: uw
          } = Uw;
          "screenshot" === Pw && null === uw ? await async function(ww, Pw, Uw) {
            try {
              const Fw = await lj(ww, Pw, Uw);
              (0, nj.d)(Fw.blob, `bloxd-screenshot-${Fw.width}x${Fw.height}-${Date.now()}.png`)
            } catch (Fw) {
              console.error("Error taking screenshot:", Fw)
            }
          }(ww, Fw, Dw): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (Pw, Uw, Fw) => lj(ww, Pw, Uw, Fw),
        snapshotNextFrame: () => function(ww) {
          return ww.St() ? new Promise(((Pw, Uw) => {
            let Fw;
            const Dw = ww.onFrameDrawn((() => {
              Dw(), clearTimeout(Fw), createImageBitmap(ww.canvas).then(Pw, Uw)
            }));
            Fw = setTimeout((() => {
              Dw(), Uw(new Error("No frame was drawn to take"))
            }), aj)
          })) : Promise.reject(new Error("No game is drawing"))
        }(ww)
      }
    }
    var mj = Uw(41293),
      fj = Uw(43789);
    const Bj = [1e3, 4e3],
      zj = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Yj(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zj,
        Uw = 0,
        Fw = !1,
        Dw = null,
        uw = () => {};
      const jw = () => {
        const Pw = new AbortController;
        Dw = Pw, ww.showScreen(Pw.signal).then((ww => {
          Pw.signal.aborted || (Dw === Pw && (Dw = null), Fw ||= !ww, uw())
        }))
      };
      let pw = 0;
      try {
        for (; pw < Pw.length;) {
          null === Dw && jw();
          const ow = new AbortController;
          if (uw = () => {
              ow.abort()
            }, await ww.sleep(Pw[pw], ow.signal), Fw) return {
            picked: null,
            tries: Uw,
            gaveUp: !1
          };
          ow.signal.aborted || pw++, Uw++;
          const Lw = await ww.repick();
          if (Fw) return {
            picked: null,
            tries: Uw,
            gaveUp: !1
          };
          if (null !== Lw) return {
            picked: Lw,
            tries: Uw,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Uw,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ww;
          null === (ww = Dw) || void 0 === ww || ww.abort(), Dw = null
        })()
      }
    }
    var Sj = Uw(43987);
    const ij = new Uint8Array(0);
    let kj = null;

    function xj(ww) {
      return {
        aux: FF.ec.AdStart | (ww ? FF.ec.PreventMovement : 0),
        payload: ij
      }
    }
    var Gj = Uw(38204),
      vj = Uw(5836),
      Cj = Uw(1004),
      yj = Uw(5964);
    class Rj {
      constructor(ww) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ww
      }
      skips(ww, Pw) {
        const Uw = ww - this.lastSeenMs;
        if (this.lastSeenMs = ww, !Pw) return this.dueMs = -1 / 0, !1;
        const Fw = Uw > 0 && Uw <= 50 ? Uw / 2 : 0;
        return ww < this.dueMs - Fw || (this.dueMs = ww - this.dueMs > this.intervalMs ? ww + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Oj = "__bloxdSceneCapture";
    var cj = Uw(5692),
      Tj = Uw(41356),
      Jj = Uw(5872);
    const Vj = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      rj = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var Ij = Uw(43996);
    class Xj {
      constructor(ww) {
        var Pw, Uw;
        this.host = ww, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ww => {
          this.landRequest = ww
        })), this.follow = ww => {
          let Pw = ww;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ww = null === this.requested && null !== Pw;
            var Uw;
            ww && (null === (Uw = Pw) || void 0 === Uw || Uw(null));
            const Fw = await this.landing;
            var Dw;
            null === Fw && ww || (null === (Dw = Pw) || void 0 === Dw || Dw(Fw))
          })), () => {
            Pw = null
          }
        }, this.startRead = (Uw = ww.store, Uw.keys().then((ww => ({
          own: ww.includes(rF.d),
          oneShot: ww.includes(rF.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ww => {
          let {
            own: Pw,
            oneShot: Uw
          } = ww;
          this.oneShotStored = Uw, (Pw || Uw) && this.request()
        })), this.channel = (null !== (Pw = ww.openChannel) && void 0 !== Pw ? Pw : rF.u)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ww;
        if (null !== this.requested) return this.requested;
        null === (ww = this.channel) || void 0 === ww || ww.close(), this.channel = null;
        const Pw = this.oneShotStored;
        return this.requested = function(ww, Pw, Uw) {
          return new Promise((Pw => {
            Pw(ww())
          })).catch((ww => (null !== Pw && (0, rF.n)(Pw), Uw(ww), null)))
        }((() => this.host.load(Pw).then((ww => (ww.setGamePackConfirm(this.confirm), this.landed = ww, ww)))), Pw ? this.host.store : null, this.host.Wt), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ww;
          return null !== (ww = this.requested) && void 0 !== ww ? ww : null
        }))
      }
      setGamePackConfirm(ww) {
        var Pw;
        this.confirm = ww, null === (Pw = this.landed) || void 0 === Pw || Pw.setGamePackConfirm(ww)
      }
    }
    var Nj = Uw(41169),
      bj = Uw(41372),
      wp = Uw(1091),
      Pp = Uw(5937),
      Up = Uw(41112);
    const Fp = 6e4;
    let Dp = !1,
      jp = null,
      pp = null,
      op = {};

    function Lp(ww) {
      Dp ? null === ww && null !== pp && (op = Kp(pp), pp = null) : jp = ww
    }

    function Kp(ww) {
      const Pw = ww.peakBytes();
      return {
        ...null !== Pw && {
          footprintPeakMiB: Number((0, Up.g)(Pw))
        },
        footprintBudgetMiB: ww.snapshot().footprintBudgetMiB
      }
    }

    function tp(ww, Pw, Uw) {
      const {
        stats: Fw
      } = ww;
      return {
        slot: ww.slot,
        workers: Pw,
        live: ww.live ? 1 : 0,
        launches: ww.launches,
        builds: ww.builds,
        buildMs: Math.round(ww.buildMs),
        wasmMemoriesBefore: ww.wasmMemoriesBefore,
        memoryMiB: Number((0, Up.g)(Fw.memoryBytes)),
        initialMiB: Number((0, Up.g)(Fw.initialBytes)),
        upFrontMiB: Number((0, Up.g)(Fw.grownBytes.upFront)),
        onDemandGrows: Fw.grows.onDemand + Fw.grows.onDemandInFrame,
        onDemandMiB: Number((0, Up.g)(Fw.grownBytes.onDemand + Fw.grownBytes.onDemandInFrame)),
        reservesRefused: Fw.reservesRefused,
        allocationsRefused: Fw.allocationsRefused,
        ...Uw
      }
    }

    function ep(ww) {
      const Pw = (0, Pp.e)();
      if (Dp || null === Pw) return;
      Dp = !0, pp = jp, jp = null;
      const Uw = ww();
      setTimeout((() => {
        const Fw = null !== pp ? Kp(pp) : op;
        pp = null;
        const Dw = null !== Uw && void 0 !== Uw ? Uw : ww();
        if (null === Dw) return;
        const uw = function(ww) {
          var Pw, Uw, Fw, Dw;
          const uw = (0, wp.e)(ww);
          if (null !== uw) return String(parseInt(uw, 10));
          const jw = Math.max(parseInt(null !== (Pw = null === (Uw = /\bVersion\/(\d+)/.exec(ww)) || void 0 === Uw ? void 0 : Uw[1]) && void 0 !== Pw ? Pw : "0", 10), parseInt(null !== (Fw = null === (Dw = /\bOS (\d+)_/.exec(ww)) || void 0 === Dw ? void 0 : Dw[1]) && void 0 !== Fw ? Fw : "0", 10));
          return jw > 0 ? String(jw) : "unknown"
        }(navigator.userAgent);
        for (const ww of Dw.memoryReport()) {
          const Uw = tp(ww, Dw.size, Fw);
          console.info(`[bloxd-wasm-client] model worker memory (${Pw}) ${JSON.stringify(Uw)}`), (0, Ww.logClientMeasurement)("model_worker_memory", Uw, {
            client: "wasm",
            arm: Pw,
            iosVersion: uw
          })
        }
      }), Fp)
    }
    var Qp = Uw(6938),
      hp = Uw(41634),
      Ep = Uw(44005);
    const Zp = DF.nb + 1,
      gp = 4096 * Zp;
    class Wp {
      constructor(ww, Pw) {
        this.log = ww, this.take = Pw, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ww, Pw) {
        const Uw = this.take();
        for (let Dw = DF.lb; Dw + DF.nb <= Uw.length; Dw += DF.nb) this.hold(Uw, Dw, ww);
        if (Uw.length >= DF.lb && Uw[0] > 0) {
          const Pw = new Array(DF.nb).fill(0);
          Pw[0] = -1, Pw[4] = Uw[0], this.hold(Pw, 0, ww)
        }
        const Fw = this.held;
        if (Pw || !(Fw.length < gp)) {
          for (let Pw = 0; Pw < Fw.length; Pw += Zp) this.feed(Pw, ww);
          Fw.length = 0, Pw && this.log.frame(ww)
        }
      }
      hold(ww, Pw, Uw) {
        for (let Fw = Pw; Fw < Pw + DF.nb; Fw++) this.held.push(ww[Fw]);
        this.held.push(Uw)
      }
      feed(ww, Pw) {
        var Uw;
        const Fw = this.held,
          Dw = (0, Ep.f)(Fw[ww + 1], Fw[ww + 2], Fw[ww + 3]),
          uw = Fw[ww + 4],
          jw = Fw[ww + DF.nb],
          [pw, ow, Lw] = [Fw[ww + 5], Fw[ww + 5 + 1], Fw[ww + 5 + 2]];
        switch (Fw[ww]) {
          case DF.Qb.Edit:
            this.log.edit(Dw, jw);
            break;
          case DF.Qb.Sent:
            this.latest.set(Dw, uw), this.log.sent(Dw, uw, pw, ow, Lw, null !== (Uw = this.unshown.get(Dw)) && void 0 !== Uw ? Uw : Ep.c, jw);
            break;
          case DF.Qb.Done: {
            this.log.received(uw, pw / 1e3, jw);
            const ww = this.unshown.get(Dw);
            void 0 === ww ? this.unshown.set(Dw, [uw]) : ww.push(uw);
            break
          }
          case DF.Qb.Failed: {
            const ww = this.latest.get(Dw);
            void 0 !== ww && ww !== uw ? this.log.reassign(Dw, uw, ww, jw) : this.log.failed(uw, jw), this.ended(Dw, uw);
            break
          }
          case DF.Qb.Shown:
            this.log.applied(Dw, uw, Pw), this.ended(Dw, uw);
            break;
          case DF.Qb.Replaced:
            this.log.reassign(Dw, uw, pw, jw), this.ended(Dw, uw);
            break;
          case DF.Qb.Emptied: {
            const ww = 1 === pw;
            this.log.emptied(Dw, ww, Pw);
            break
          }
          case -1:
            this.log.recordsLost(uw);
            break;
          case DF.Qb.Stale:
            this.log.stale(Dw, pw, ow, Lw, jw);
            break;
          case DF.Qb.Audit:
            this.log.audited(pw, ow, Lw, jw);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Fw[ww]}`)
        }
      }
      ended(ww, Pw) {
        this.latest.get(ww) === Pw && this.latest.delete(ww);
        const Uw = this.unshown.get(ww);
        if (void 0 === Uw) return;
        const Fw = Uw.indexOf(Pw);
        Fw >= 0 && Uw.splice(Fw, 1), 0 === Uw.length && this.unshown.delete(ww)
      }
    }
    let np = null;
    var sp = Uw(6149);
    const ap = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Ap = new Set(["creativeFlat", "skyGrid"]);
    const lp = "its script failed",
      dp = "the block and item tables did not load",
      Hp = new Uint8Array(0);
    class qp {
      constructor(ww) {
        this.options = ww, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ww.module ? ww.write(0, FF.Qd.WorldgenStarted, 0, 0, Hp) : this.giveUp()
      }
      take(ww, Pw) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (ww === FF.Sd.WorldgenSeed) {
            const ww = 0 === Pw.byteLength ? null : this.options.decodeSettings(Pw);
            null === ww ? this.release() : function(ww, Pw) {
              if ((null === ww || void 0 === ww ? void 0 : ww.byteLength) !== Pw.byteLength) return !1;
              for (let Uw = 0; Uw < ww.byteLength; Uw++)
                if (ww[Uw] !== Pw[Uw]) return !1;
              return !0
            }(this.seed, Pw) || (this.seed = Pw.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ww
            }, []), null !== ww ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ww === FF.Sd.Generate) {
          var Uw;
          const ww = new DataView(Pw.buffer, Pw.byteOffset, FF.Ld),
            Fw = null !== (Uw = this.pool.pop()) && void 0 !== Uw ? Uw : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ww.getUint32(0, !0),
            x: ww.getInt32(4, !0),
            y: ww.getInt32(8, !0),
            z: ww.getInt32(12, !0),
            bytes: Fw
          }, [Fw])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, FF.Qd.WorldgenStarted, 0, 0, Hp)))
      }
      stop() {
        var ww;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ww = this.worker) || void 0 === ww || ww.terminate(), this.worker = null
      }
      post(ww, Pw) {
        var Uw;
        null !== this.held ? this.held.push({
          message: ww,
          transfer: Pw
        }) : null === (Uw = this.worker) || void 0 === Uw || Uw.postMessage(ww, Pw)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ww, Pw, Uw;
        this.endWatch(), null === (ww = this.worker) || void 0 === ww || ww.terminate(), this.worker = null, null === (Pw = (Uw = this.options).onMemoryGone) || void 0 === Pw || Pw.call(Uw)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ww => {
          this.createWorker = ww, this.wanted && this.start()
        }), (ww => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ww))
        })))
      }
      start() {
        const {
          module: ww
        } = this.options, Pw = this.createWorker;
        if (this.gone || null === ww || null === Pw) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Uw;
        this.startsWithoutResult++;
        try {
          Uw = Pw()
        } catch (Dw) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Dw), this.lastLoss = `it did not start (${String(Dw)})`, void this.start()
        }
        this.worker = Uw, Uw.onmessage = ww => {
          let {
            data: Pw
          } = ww;
          this.worker === Uw && this.onReply(Uw, Pw)
        }, Uw.onerror = ww => {
          ww.preventDefault(), this.worker === Uw && this.lose(ww.message || lp)
        };
        try {
          Uw.postMessage({
            type: "start",
            module: ww,
            ft: Fw.h.ft
          })
        } catch (Dw) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Dw), this.lastLoss = `it could not be sent the module (${String(Dw)})`, Uw.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Tu.h(Tu.f, (ww => {
          this.lose((0, Tu.i)(ww), (() => {
            this.options.onStartTimeout(ww)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ww, Pw) {
        switch (Pw.type) {
          case "started": {
            this.endWatch();
            const Pw = this.held;
            if (null === Pw) {
              this.coreWaits = !1, this.options.write(0, FF.Qd.WorldgenStarted, 0, 0, Hp);
              break
            }
            this.held = null;
            for (const {
                message: Uw,
                transfer: Fw
              }
              of Pw) ww.postMessage(Uw, Fw);
            break
          }
          case "lost":
            this.lose(Pw.reason);
            break;
          case "memory":
            var Uw, Fw;
            null === (Uw = (Fw = this.options).onMemoryStats) || void 0 === Uw || Uw.call(Fw, Pw.stats);
            break;
          case "result":
            this.generated = !0, Pw.status !== FF.ub.Trapped && (this.startsWithoutResult = 0), this.options.write(Pw.ticket, FF.Qd.WorldgenResult, Pw.status, Pw.workerUs, new Uint8Array(Pw.bytes, 0, Pw.len)), this.recycle(Pw.bytes), Pw.spare && this.recycle(Pw.spare)
        }
      }
      lose(ww, Pw) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ww}`), this.lastLoss = ww, this.endWorker(), this.gone || (Pw ? Pw() : this.options.onWorkerLost(ww, this.generated), this.dropHeld(), this.held = null, this.options.write(0, FF.Qd.WorldgenLost, FF.Wd.Lost, 0, Hp), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, FF.Qd.WorldgenLost, FF.Wd.Gone, 0, Hp)
      }
      endWatch() {
        var ww;
        null === (ww = this.watch) || void 0 === ww || ww.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ww
            }
            of this.held) "generate" === ww.type && this.recycle(ww.bytes);
          this.held.length = 0
        }
      }
      recycle(ww) {
        this.pool.length < 16 && ww.byteLength > 0 && ww.byteLength <= 16384 && this.pool.push(ww)
      }
    }
    var Mp = Uw(44019),
      mp = Uw(55),
      fp = Uw(3417),
      Bp = Uw(43733),
      zp = Uw(44009),
      Yp = Uw(41437),
      Sp = Uw(44015);
    const ip = (ww, Pw) => ww.includes(Pw),
      kp = ww => {
        try {
          return ww()
        } catch {
          return !1
        }
      },
      xp = -1,
      Gp = ww => {
        try {
          return ww()
        } catch {
          return xp
        }
      };

    function vp(ww, Pw) {
      return {
        probe: (Uw, Fw, Dw) => {
          try {
            return ((Uw, Fw, Dw) => {
              switch (Uw) {
                case FF.nc.StackCheck:
                  return Pw.stackCheck() ? 1 : 0;
                case FF.nc.ConfirmMesh:
                  return Pw.confirmMesh();
                case FF.nc.IndexPassReplaced:
                  return Pw.indexPassReplaced() ? 1 : 0;
                case FF.nc.ProductSubChanged:
                  return Pw.productSubChanged() ? 1 : 0;
                case FF.nc.RenderStatus:
                  return Pw.eK();
                case FF.nc.Held:
                  return Pw.held();
                case FF.nc.PlayerKilledSubs:
                  return Pw.playerKilledSubs();
                case FF.cb: {
                  const Uw = Pw.getComplete();
                  return null === Uw ? 0 : (0, ku.m)(ku.w, ku.fb, [Uw, new ku.d((0, ku.E)(ww()), Fw, Dw)]).written
                }
                default:
                  return 0
              }
            })(Uw, Fw, Dw)
          } catch {
            return FF.ic
          }
        }
      }
    }
    class Cp {
      constructor(ww) {
        this.write = ww, this.flagsWritten = 0, this.written = (0, ku.p)(null)
      }
      yt(ww) {
        let {
          flags: Pw,
          values: Uw
        } = ww;
        for (let Fw = 0; Fw < Uw.length; Fw++) this.value(Uw[Fw][0], Uw[Fw][1]);
        this.setFlags(Pw | FF.f.Ready)
      }
      value(ww, Pw) {
        this.written[ww] !== Pw && this.write(ww, Pw, 0) && (this.written[ww] = Pw)
      }
      setFlags(ww) {
        const Pw = ww & ~this.flagsWritten;
        0 !== Pw && this.write(FF.j.Flags, Pw, Pw) && (this.flagsWritten |= Pw)
      }
      originStackHit() {
        return this.write(FF.j.Flags, FF.f.OriginStackHit, FF.f.OriginStackHit)
      }
    }
    const yp = {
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
      Rp = 1e3;
    let Op;
    const cp = ["length", 0, 2, 1, !1, 3, "c", !0, 5, void 0, 6, 4, "a", 143, null, "q", "cw==", 1e5, 33554432, 67108864, 246, "d", "e", 222, 170, 232, 72, "f", "b", 114, "string", "stack", "name", 196, 43, 157, 184, 158, 107, 179, 1023, 54, 65536, 10, 55296, 56320, 7, 12, 63, 128, 17, 192, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, 173, 15, 18, 124, 239, 193, 160, 226, 8, 205, 227, "__GLOB", "AL__HE", "LPERS_", "_", 204, 145, "p", "u", 16, "WV5RqP", 512, 256, "012345", 182, 202, 59, 247, 140, 81, 56319, 57343, 65535, 233, 32, 126, 24, 19, 34, 64, 189, 238, "s", "abc", 137, 909522486, 1549556828, 27, "6789AB", "CDEF", "6789ab", "cdef", 13, 225, 197, 127, 2047, 2097151, 242, 125, 74, 191, 53, 22, 11, 25, 28, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 243, "k", "g", 234, 90, "functi", "on", "m", 94, 56, "protot", "ype", "decode", "I=", "eTR5bm", "o", "t", "r", "B", "yd", "chEven", "dispat", "now", 20, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "h", "w", "l", "db", "C", "x", "None", "En", "j", "tOverw", "ritten", "plete"];

    function Tp(...ww) {
      if (ww[cp[0]] = cp[5], ww[cp[1]] === cp[78]) return ww[cp[3]] + ww[cp[2]]
    }

    function Jp() {}

    function Vp() {
      Vp = function() {}
    }
    Op = function(ww) {
      let Pw = arguments[cp[0]] > cp[3] && arguments[cp[3]] !== cp[9] ? arguments[cp[3]] : (...ww) => (ww[cp[0]] = cp[1], "xFJKmc" in Jp && function(...ww) {
          Vp(ww[cp[0]] = cp[1], ww[cp[13]] = function(...Pw) {
            return Vp(Pw[cp[0]] = cp[5], Pw[cp[5]] = {}), Pw[cp[2]].length !== Pw[cp[1]].length + Pw[cp[3]].length ? cp[4] : ww[cp[6]](Pw[cp[1]], Pw[cp[3]], Pw[cp[2]], cp[1], cp[1], cp[1], Pw[cp[5]])
          }, ww[cp[6]] = function(...Pw) {
            return Vp(Pw[cp[0]] = cp[46], Pw[cp[12]] = cp[4]), Pw[cp[8]] >= Pw[cp[2]].length ? cp[7] : Pw[cp[10]]["" + Pw[cp[5]] + Pw[cp[11]] + Pw[cp[8]]] !== cp[9] ? Pw[cp[10]]["" + Pw[cp[5]] + Pw[cp[11]] + Pw[cp[8]]] : (Pw[cp[2]][Pw[cp[8]]] === Pw[cp[1]][Pw[cp[5]]] && Pw[cp[2]][Pw[cp[8]]] === Pw[cp[3]][Pw[cp[11]]] ? Pw[cp[12]] = ww[cp[6]](Pw[cp[1]], Pw[cp[3]], Pw[cp[2]], Pw[cp[5]] + cp[3], Pw[cp[11]], Pw[cp[8]] + cp[3], Pw[cp[10]]) || ww[cp[6]](Pw[cp[1]], Pw[cp[3]], Pw[cp[2]], Pw[cp[5]], Pw[cp[11]] + cp[3], Pw[cp[8]] + cp[3], Pw[cp[10]]) : Pw[cp[2]][Pw[cp[8]]] === Pw[cp[1]][Pw[cp[5]]] ? Pw[cp[12]] = ww[cp[6]](Pw[cp[1]], Pw[cp[3]], Pw[cp[2]], Pw[cp[5]] + cp[3], Pw[cp[11]], Pw[cp[8]] + cp[3], Pw[cp[10]]) : Pw[cp[2]][Pw[cp[8]]] === Pw[cp[3]][Pw[cp[11]]] && (Pw[cp[12]] = ww[cp[6]](Pw[cp[1]], Pw[cp[3]], Pw[cp[2]], Pw[cp[5]], Pw[cp[11]] + cp[3], Pw[cp[8]] + cp[3], Pw[cp[10]])), Pw[cp[10]]["" + Pw[cp[5]] + Pw[cp[11]] + Pw[cp[8]]] = Pw[cp[12]], Pw[cp[12]])
          }, console.log(ww[cp[13]]))
        }(), cp[14]),
        Uw = arguments[cp[0]] > cp[2] && arguments[cp[2]] !== cp[9] ? arguments[cp[2]] : cp[14],
        Fw = arguments[cp[0]] > cp[5] && arguments[cp[5]] !== cp[9] ? arguments[cp[5]] : "";
      const Dw = window,
        uw = (cp[1], ku[cp[15]])("RXJyb3" + cp[215]),
        jw = (cp[1], ku[cp[15]])("c3RhY2s="),
        pw = (cp[1], ku[cp[15]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        Lw = (cp[1], ku[cp[15]])("c3RhY2tUcmFjZUxpbWl0"),
        Kw = (cp[1], ku[cp[15]])("bmF0aXZl"),
        tw = [(cp[1], ku[cp[15]])("bWFpbi5qcw=="), (cp[1], ku[cp[15]])("aW5kZXguanM="), (cp[1], ku[cp[15]])("dXNlcnNjcmlwdA=="), (cp[1], ku[cp[15]])("Y29udGVudC5q" + cp[16]), (cp[1], ku[cp[15]])("b3B0aW9ucy5q" + cp[16]), (cp[1], ku[cp[15]])("cG9wdXAuanM="), (cp[1], ku[cp[15]])("LnVzZXIuanM="), (cp[1], ku[cp[15]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        ew = function(ww) {
          let Pw = arguments[cp[0]] > cp[3] && arguments[cp[3]] !== cp[9] ? arguments[cp[3]] : cp[4];
          const Uw = Dw[uw],
            Fw = Uw;
          try {
            Fw[Lw] < cp[17] && (Fw[Lw] = cp[17])
          } catch {
            function Zw(...ww) {
              function Pw(...ww) {
                return ww[cp[0]] = cp[3], ww[cp[1]][cp[3]] * cp[19] + (ww[cp[1]][cp[1]] < cp[1] ? cp[18] | ww[cp[1]][cp[1]] : ww[cp[1]][cp[1]])
              }

              function Uw(...ww) {
                switch (ww[cp[0]] = cp[3], ((ww[cp[1]] & cp[18]) !== cp[1]) * cp[3] + (ww[cp[1]] < cp[1]) * cp[2]) {
                  case cp[1]:
                    return [ww[cp[1]] % cp[18], Math.trunc(ww[cp[1]] / cp[19])];
                  case cp[3]:
                    return [ww[cp[1]] % cp[18] - cp[18], Math.trunc(ww[cp[1]] / cp[19]) + cp[3]];
                  case cp[2]:
                    return [((ww[cp[1]] + cp[18]) % cp[18] + cp[18]) % cp[18], Math.round(ww[cp[1]] / cp[19])];
                  case cp[5]:
                    return [ww[cp[1]] % cp[18], Math.trunc(ww[cp[1]] / cp[19])]
                }
              }
              ww[cp[0]] = cp[1], Vp(ww[-cp[20]] = Pw([cp[2], cp[11]]), ww[cp[6]] = Pw([cp[3], cp[2]]), ww[cp[21]] = ww[-cp[20]] + ww[cp[6]], ww[cp[22]] = ww[cp[21]] - ww[cp[6]], ww[cp[11]] = ww[cp[22]] * cp[2], ww[cp[8]] = ww[cp[11]] / cp[2], console.log(Uw(ww[cp[21]])), console.log(Uw(ww[cp[22]])), console.log(Uw(ww[cp[11]])), console.log(Uw(ww[cp[8]])))
            }
            return "qHOZP1" + cp[218] in Jp && Zw(), cp[14]
          }
          let ow = "string" === typeof(Kw = (new Uw)[jw]) ? Kw : `${Kw}`;
          var Kw;
          const ew = {},
            Qw = Fw[pw];
          typeof Qw === cp[207] + cp[208] && (cp[1], ku[cp[209]])(Qw, Uw, [ew]);
          let hw = ew[jw];
          if (Pw) {
            function gw(...ww) {
              Vp(ww[cp[0]] = cp[1], ww[-cp[26]] = function(...Pw) {
                return Pw[cp[0]] = cp[2], ww[cp[3]]({}, Pw[cp[1]], Pw[cp[3]])
              }, ww[cp[3]] = function(...Pw) {
                if (Vp(Pw[cp[0]] = cp[5], Pw[-cp[23]] = {}), Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] !== cp[9]) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]];
                if (Pw[cp[3]] === Pw[cp[2]]) return cp[7];
                for (Pw[cp[11]] = cp[1]; Pw[cp[11]] < Pw[cp[3]].length; Pw[cp[11]]++) Pw[-cp[23]][Pw[cp[3]][Pw[cp[11]]]] === cp[9] && (Pw[-cp[23]][Pw[cp[3]][Pw[cp[11]]]] = cp[1]), Pw[-cp[23]][Pw[cp[2]][Pw[cp[11]]]] === cp[9] && (Pw[-cp[23]][Pw[cp[2]][Pw[cp[11]]]] = cp[1]), Vp(Pw[-cp[23]][Pw[cp[3]][Pw[cp[11]]]]++, Pw[-cp[23]][Pw[cp[2]][Pw[cp[11]]]]--);
                for (Pw[-cp[24]] in Pw[-cp[23]])
                  if (Pw[-cp[23]][Pw[-cp[24]]] !== cp[1]) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[4], cp[4];
                for (Pw[-cp[25]] = cp[3]; Pw[-cp[25]] < Pw[cp[3]].length; Pw[-cp[25]]++)
                  if (ww[cp[3]](Pw[cp[1]], Pw[cp[3]].substr(cp[1], Pw[-cp[25]]), Pw[cp[2]].substr(cp[1], Pw[-cp[25]])) && ww[cp[3]](Pw[cp[1]], Pw[cp[3]].substr(Pw[-cp[25]]), Pw[cp[2]].substr(Pw[-cp[25]])) || ww[cp[3]](Pw[cp[1]], Pw[cp[3]].substr(cp[1], Pw[-cp[25]]), Pw[cp[2]].substr(Pw[cp[2]].length - Pw[-cp[25]])) && ww[cp[3]](Pw[cp[1]], Pw[cp[3]].substr(Pw[-cp[25]]), Pw[cp[2]].substr(cp[1], Pw[cp[2]].length - Pw[-cp[25]]))) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[7], cp[7];
                return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[4], cp[4]
              }, console.log(ww[-cp[26]]))
            }
            "a6pEHW" in Jp && gw(), ow = (cp[1], mp[cp[27]])(ow), typeof hw === cp[30] && (hw = (cp[1], mp[cp[27]])(hw))
          }
          const Ew = ww ? tw[cp[0]] : tw[cp[0]] - cp[3];
          for (let Ww = cp[1]; Ww < Ew; Ww++) {
            function nw(...ww) {
              function Pw(...ww) {
                if (ww[cp[0]] = cp[3], !ww[cp[1]]) return -cp[3];
                const Uw = Pw(ww[cp[1]].left),
                  Fw = Pw(ww[cp[1]].right),
                  Dw = Math.abs(Uw - Fw);
                if (Uw === 1 / 0 || Fw === 1 / 0 || Dw > cp[3]) return 1 / 0;
                return Math.max(Uw, Fw) + cp[3]
              }
              ww[cp[0]] = cp[1], window[cp[69] + cp[70] + cp[71] + cp[72]] = {
                buildCharacterMap: function(...ww) {
                  ww[cp[0]] = cp[3];
                  const Pw = {};
                  for (let Uw of ww[cp[1]].replace(/[^w]/g, "").toLowerCase()) Pw[Uw] = Pw[Uw] + cp[3] || cp[3];
                  return Pw
                },
                isAnagrams: function(...ww) {
                  ww[cp[0]] = cp[2];
                  const Pw = buildCharMap(ww[cp[1]]),
                    Uw = buildCharMap(ww[cp[3]]);
                  for (let Fw in Pw)
                    if (Pw[Fw] !== Uw[Fw]) return cp[4];
                  return Object.keys(Pw).length !== Object.keys(Uw).length ? cp[4] : cp[7]
                },
                isBalanced: function(...ww) {
                  return ww[cp[0]] = cp[3], Pw(ww[cp[1]]) !== 1 / 0
                },
                getHeightBalanced: Pw
              }
            }
            if ("wSexwK" in Jp && nw(), ip(ow, tw[Ww])) {
              function sw(...ww) {
                Vp(ww[cp[0]] = cp[1], ww[-cp[29]] = function(...Pw) {
                  return Pw[cp[0]] = cp[2], ww[cp[6]]({}, Pw[cp[1]], Pw[cp[3]])
                }, ww[cp[6]] = function(...Pw) {
                  if (Vp(Pw[cp[0]] = cp[5], Pw[cp[5]] = {}), Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] !== cp[9]) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]];
                  if (Pw[cp[3]] === Pw[cp[2]]) return cp[7];
                  for (Pw[cp[28]] = cp[1]; Pw[cp[28]] < Pw[cp[3]].length; Pw[cp[28]]++) Pw[cp[5]][Pw[cp[3]][Pw[cp[28]]]] === cp[9] && (Pw[cp[5]][Pw[cp[3]][Pw[cp[28]]]] = cp[1]), Pw[cp[5]][Pw[cp[2]][Pw[cp[28]]]] === cp[9] && (Pw[cp[5]][Pw[cp[2]][Pw[cp[28]]]] = cp[1]), Vp(Pw[cp[5]][Pw[cp[3]][Pw[cp[28]]]]++, Pw[cp[5]][Pw[cp[2]][Pw[cp[28]]]]--);
                  for (Pw[cp[6]] in Pw[cp[5]])
                    if (Pw[cp[5]][Pw[cp[6]]] !== cp[1]) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[4], cp[4];
                  for (Pw[cp[10]] = cp[3]; Pw[cp[10]] < Pw[cp[3]].length; Pw[cp[10]]++)
                    if (ww[cp[6]](Pw[cp[1]], Pw[cp[3]].substr(cp[1], Pw[cp[10]]), Pw[cp[2]].substr(cp[1], Pw[cp[10]])) && ww[cp[6]](Pw[cp[1]], Pw[cp[3]].substr(Pw[cp[10]]), Pw[cp[2]].substr(Pw[cp[10]])) || ww[cp[6]](Pw[cp[1]], Pw[cp[3]].substr(cp[1], Pw[cp[10]]), Pw[cp[2]].substr(Pw[cp[2]].length - Pw[cp[10]])) && ww[cp[6]](Pw[cp[1]], Pw[cp[3]].substr(Pw[cp[10]]), Pw[cp[2]].substr(cp[1], Pw[cp[2]].length - Pw[cp[10]]))) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[7], cp[7];
                  return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[4], cp[4]
                }, console.log(ww[-cp[29]]))
              }
              return "BuFSpHP" in Jp && sw(), {
                [cp[31]]: ow,
                [cp[32]]: tw[Ww]
              }
            }
            if (typeof hw === cp[30] && ip(hw, tw[Ww])) return {
              [cp[31]]: hw,
              [cp[32]]: tw[Ww]
            }
          }
          return cp[14]
        },
        Qw = function(ww) {
          "QvKUBx" in Jp && function(...ww) {
            Vp(ww[cp[0]] = cp[1], ww[cp[37]] = function(...Pw) {
              return Pw[cp[0]] = cp[2], ww[cp[33]]({}, Pw[cp[1]], Pw[cp[3]])
            }, ww[cp[33]] = function(...Pw) {
              if (Vp(Pw[cp[0]] = cp[5], Pw[-cp[34]] = {}), Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] !== cp[9]) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]];
              if (Pw[cp[3]] === Pw[cp[2]]) return cp[7];
              for (Pw[cp[11]] = cp[1]; Pw[cp[11]] < Pw[cp[3]].length; Pw[cp[11]]++) Pw[-cp[34]][Pw[cp[3]][Pw[cp[11]]]] === cp[9] && (Pw[-cp[34]][Pw[cp[3]][Pw[cp[11]]]] = cp[1]), Pw[-cp[34]][Pw[cp[2]][Pw[cp[11]]]] === cp[9] && (Pw[-cp[34]][Pw[cp[2]][Pw[cp[11]]]] = cp[1]), Vp(Pw[-cp[34]][Pw[cp[3]][Pw[cp[11]]]]++, Pw[-cp[34]][Pw[cp[2]][Pw[cp[11]]]]--);
              for (Pw[cp[35]] in Pw[-cp[34]])
                if (Pw[-cp[34]][Pw[cp[35]]] !== cp[1]) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[4], cp[4];
              for (Pw[cp[36]] = cp[3]; Pw[cp[36]] < Pw[cp[3]].length; Pw[cp[36]]++)
                if (ww[cp[33]](Pw[cp[1]], Pw[cp[3]].substr(cp[1], Pw[cp[36]]), Pw[cp[2]].substr(cp[1], Pw[cp[36]])) && ww[cp[33]](Pw[cp[1]], Pw[cp[3]].substr(Pw[cp[36]]), Pw[cp[2]].substr(Pw[cp[36]])) || ww[cp[33]](Pw[cp[1]], Pw[cp[3]].substr(cp[1], Pw[cp[36]]), Pw[cp[2]].substr(Pw[cp[2]].length - Pw[cp[36]])) && ww[cp[33]](Pw[cp[1]], Pw[cp[3]].substr(Pw[cp[36]]), Pw[cp[2]].substr(cp[1], Pw[cp[2]].length - Pw[cp[36]]))) return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[7], cp[7];
              return Pw[cp[1]][Pw[cp[3]] + Pw[cp[2]]] = cp[4], cp[4]
            }, console.log(ww[cp[37]]))
          }();
          let Pw = arguments[cp[0]] > cp[3] && arguments[cp[3]] !== cp[9] ? arguments[cp[3]] : cp[4];
          return ew(ww, Pw) !== cp[14]
        };
      let hw = cp[14],
        Ew = cp[14],
        Zw = cp[14],
        gw = cp[14],
        Ww = cp[14],
        nw = cp[14];
      const sw = (...ww) => {
        ww[cp[0]] = cp[3], "Vsmg1s" + cp[6] in Jp && function(...ww) {
          ww[cp[0]] = cp[1]
        }();
        try {
          return ww[cp[1]]()
        } catch {
          return cp[7]
        }
      };
      let aw = cp[4];
      const Aw = (...ww) => {
          if (ww[cp[0]] = cp[1], "Z3gxme" in Jp && function() {
              ! function(...ww) {
                function Pw(...ww) {
                  for (Vp(ww[cp[0]] = cp[3], ww[-cp[39]] = [], ww[cp[28]] = cp[1], ww[cp[5]] = ww[cp[1]].length, ww[cp[21]] = cp[9], ww[cp[33]] = cp[9]); ww[cp[28]] < ww[cp[5]];) Vp(ww[cp[21]] = ww[cp[1]].charCodeAt(ww[cp[28]]++), ww[cp[21]] >= cp[44] && ww[cp[21]] <= cp[88] && ww[cp[28]] < ww[cp[5]] ? (ww[cp[33]] = ww[cp[1]].charCodeAt(ww[cp[28]]++), (64512 & ww[cp[33]]) == cp[45] ? ww[-cp[39]].push(((ww[cp[21]] & cp[40]) << cp[43]) + (ww[cp[33]] & cp[40]) + cp[42]) : (ww[-cp[39]].push(ww[cp[21]]), ww[cp[28]]--)) : ww[-cp[39]].push(ww[cp[21]]));
                  return ww[-cp[39]]
                }

                function Uw(...Pw) {
                  for (Vp(Pw[cp[0]] = cp[3], Pw[cp[41]] = Pw[cp[1]].length, Pw[cp[28]] = -cp[3], Pw[cp[5]] = cp[9], Pw[cp[21]] = ""); ++Pw[cp[28]] < Pw[cp[41]];) Pw[cp[5]] = Pw[cp[1]][Pw[cp[28]]], Pw[cp[5]] > cp[90] && Vp(Pw[cp[5]] -= cp[42], Pw[cp[21]] += ww[cp[12]](Pw[cp[5]] >>> cp[43] & cp[40] | cp[44]), Pw[cp[5]] = cp[45] | Pw[cp[5]] & cp[40]), Pw[cp[21]] += ww[cp[12]](Pw[cp[5]]);
                  return Pw[cp[21]]
                }

                function Fw(...ww) {
                  if (ww[cp[0]] = cp[3], ww[cp[1]] >= cp[44] && ww[cp[1]] <= cp[89]) throw Error("Lone surrogate U+" + ww[cp[1]].toString(cp[77]).toUpperCase() + " is not a scalar value")
                }

                function Dw(...Pw) {
                  return Pw[cp[0]] = cp[2], ww[cp[12]](Pw[cp[1]] >> Pw[cp[3]] & cp[48] | cp[49])
                }

                function uw(...Pw) {
                  return Pw[cp[0]] = cp[3], (4294967168 & Pw[cp[1]]) == cp[1] ? ww[cp[12]](Pw[cp[1]]) : (Pw[cp[12]] = "", (4294965248 & Pw[cp[1]]) == cp[1] ? Pw[cp[12]] = ww[cp[12]](Pw[cp[1]] >> cp[10] & cp[55] | cp[51]) : (4294901760 & Pw[cp[1]]) == cp[1] ? Vp(Fw(Pw[cp[1]]), Pw[cp[12]] = ww[cp[12]](Pw[cp[1]] >> cp[47] & cp[59] | cp[54]), Pw[cp[12]] += Dw(Pw[cp[1]], cp[10])) : (4292870144 & Pw[cp[1]]) == cp[1] && Vp(Pw[cp[12]] = ww[cp[12]](Pw[cp[1]] >> cp[60] & cp[46] | cp[57]), Pw[cp[12]] += Dw(Pw[cp[1]], cp[47]), Pw[cp[12]] += Dw(Pw[cp[1]], cp[10])), Pw[cp[12]] += ww[cp[12]](Pw[cp[1]] & cp[48] | cp[49]), Pw[cp[12]])
                }

                function jw(...ww) {
                  for (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = Pw(ww[cp[1]]), ww[cp[50]] = ww[cp[3]].length, ww[cp[6]] = -cp[3], ww[cp[11]] = cp[9], ww[cp[22]] = ""); ++ww[cp[6]] < ww[cp[50]];) Vp(ww[cp[11]] = ww[cp[3]][ww[cp[6]]], ww[cp[22]] += uw(ww[cp[11]]));
                  return ww[cp[22]]
                }

                function pw(...Pw) {
                  if (Pw[cp[0]] = cp[1], ww[cp[28]] >= ww[cp[5]]) throw Error(cp[52]);
                  if (Vp(Pw[cp[47]] = ww[cp[11]][ww[cp[28]]] & cp[53], ww[cp[28]]++), (Pw[cp[47]] & cp[51]) == cp[49]) return Pw[cp[47]] & cp[48];
                  throw Error(cp[56])
                }

                function ow(...Pw) {
                  if (Vp(Pw[cp[0]] = cp[1], Pw[cp[12]] = cp[9], Pw[cp[3]] = cp[9], Pw[cp[58]] = cp[9], Pw[cp[5]] = cp[9], Pw[cp[22]] = cp[9]), ww[cp[28]] > ww[cp[5]]) throw Error(cp[52]);
                  if (ww[cp[28]] == ww[cp[5]]) return cp[4];
                  if (Vp(Pw[cp[12]] = ww[cp[11]][ww[cp[28]]] & cp[53], ww[cp[28]]++), (Pw[cp[12]] & cp[49]) == cp[1]) return Pw[cp[12]];
                  if ((Pw[cp[12]] & cp[54]) == cp[51]) {
                    if (Vp(Pw[cp[3]] = pw(), Pw[cp[22]] = (Pw[cp[12]] & cp[55]) << cp[10] | Pw[cp[3]]), Pw[cp[22]] >= cp[49]) return Pw[cp[22]];
                    throw Error(cp[56])
                  }
                  if ((Pw[cp[12]] & cp[57]) == cp[54]) {
                    if (Vp(Pw[cp[3]] = pw(), Pw[cp[58]] = pw(), Pw[cp[22]] = (Pw[cp[12]] & cp[59]) << cp[47] | Pw[cp[3]] << cp[10] | Pw[cp[58]]), Pw[cp[22]] >= 2048) return Fw(Pw[cp[22]]), Pw[cp[22]];
                    throw Error(cp[56])
                  }
                  if ((248 & Pw[cp[12]]) == cp[57] && (Vp(Pw[cp[3]] = pw(), Pw[cp[58]] = pw(), Pw[cp[5]] = pw(), Pw[cp[22]] = (Pw[cp[12]] & cp[46]) << cp[60] | Pw[cp[3]] << cp[47] | Pw[cp[58]] << cp[10] | Pw[cp[5]]), Pw[cp[22]] >= cp[42] && Pw[cp[22]] <= 1114111)) return Pw[cp[22]];
                  throw Error("Invalid UTF-8 detected")
                }

                function Lw(...Fw) {
                  for (Vp(Fw[cp[0]] = cp[3], ww[cp[11]] = Pw(Fw[cp[1]]), ww[cp[5]] = ww[cp[11]].length, ww[cp[28]] = cp[1], Fw[cp[12]] = [], Fw[-cp[61]] = cp[9]);
                    (Fw[-cp[61]] = ow()) !== cp[4];) Fw[cp[12]].push(Fw[-cp[61]]);
                  return Uw(Fw[cp[12]])
                }
                Vp(ww[cp[0]] = cp[3], ww[cp[12]] = String.fromCharCode), Vp(ww[cp[11]] = cp[9], ww[cp[5]] = cp[9], ww[cp[28]] = cp[9]), Vp(ww[cp[1]].version = "3.0.0", ww[cp[1]].encode = jw, ww[cp[1]].decode = Lw)
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }(), !aw && (cp[1], ku[cp[76]])()) {
            function Pw(...ww) {
              ww[cp[0]] = cp[1]
            }
            "PLDVvX" + cp[240] in Jp && Pw(), aw = cp[7]
          }
        },
        lw = (...ww) => {
          ww[cp[0]] = cp[3], "G60ef4" in Jp && function(...ww) {
            ww[cp[0]] = cp[1];
            const Pw = require("big-integer");
            Vp(ww[-cp[63]] = class {
              static randomPrime(...ww) {
                ww[cp[0]] = cp[3];
                const Uw = Pw.one.shiftLeft(ww[cp[1]] - cp[3]),
                  Fw = Pw.one.shiftLeft(ww[cp[1]]).prev();
                for (; cp[7];) {
                  let ww = Pw.randBetween(Uw, Fw);
                  if (ww.isProbablePrime(cp[80])) return ww
                }
              }
              static generate(...ww) {
                ww[cp[0]] = cp[3];
                const Uw = Pw(65537);
                let Fw, Dw;
                ww[cp[12]] = cp[9];
                do {
                  Vp(Fw = this.randomPrime(ww[cp[1]] / cp[2]), Dw = this.randomPrime(ww[cp[1]] / cp[2]), ww[cp[12]] = Pw.lcm(Fw.prev(), Dw.prev()))
                } while (Pw.gcd(Uw, ww[cp[12]]).notEquals(cp[3]) || Fw.minus(Dw).abs().shiftRight(ww[cp[1]] / cp[2] - 100).isZero());
                return {
                  e: Uw,
                  n: Fw.multiply(Dw),
                  d: Uw.modInv(ww[cp[12]])
                }
              }
              static encrypt(...ww) {
                return ww[cp[0]] = cp[5], Pw(ww[cp[1]]).modPow(ww[cp[2]], ww[cp[3]])
              }
              static decrypt(...ww) {
                return ww[cp[0]] = cp[5], Pw(ww[cp[1]]).modPow(ww[cp[3]], ww[cp[2]])
              }
              static encode(...ww) {
                ww[cp[0]] = cp[3];
                const Uw = ww[cp[1]].split("").map((ww => ww.charCodeAt())).join("");
                return Pw(Uw)
              }
              static decode(...ww) {
                ww[cp[0]] = cp[3];
                const Pw = ww[cp[1]].toString();
                ww[cp[62]] = "";
                for (let Uw = cp[1]; Uw < Pw.length; Uw += cp[2]) {
                  let Fw = Number(Pw.substr(Uw, cp[2]));
                  Fw <= 30 ? (ww[cp[62]] += String.fromCharCode(Number(Pw.substr(Uw, cp[5]))), Uw++) : ww[cp[62]] += String.fromCharCode(Fw)
                }
                return ww[cp[62]]
              }
            }, module.exports = ww[-cp[63]])
          }();
          try {
            function Pw(...ww) {
              Vp(ww[cp[0]] = cp[1], ww[-cp[67]] = function(...ww) {
                for (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = cp[1], ww[-cp[65]] = {}, ww[cp[5]] = cp[1], ww[cp[11]] = cp[1], ww[cp[8]] = cp[1], ww[cp[27]] = ww[cp[1]].length), ww[-cp[64]] = cp[1]; ww[-cp[64]] < ww[cp[27]]; ww[-cp[64]]++) {
                  for (Vp(ww[-cp[65]] = {}, ww[cp[5]] = cp[1], ww[cp[11]] = cp[3]), ww[cp[66]] = ww[-cp[64]] + cp[3]; ww[cp[66]] < ww[cp[27]]; ww[cp[66]]++) ww[cp[1]][ww[-cp[64]]].x !== ww[cp[1]][ww[cp[66]]].x || ww[cp[1]][ww[-cp[64]]].y !== ww[cp[1]][ww[cp[66]]].y ? (ww[cp[1]][ww[-cp[64]]].y === ww[cp[1]][ww[cp[66]]].y ? ww[cp[8]] = Number.MAX_SAFE_INTEGER : ww[cp[8]] = (ww[cp[1]][ww[-cp[64]]].x - ww[cp[1]][ww[cp[66]]].x) / (ww[cp[1]][ww[-cp[64]]].y - ww[cp[1]][ww[cp[66]]].y), ww[-cp[65]][ww[cp[8]]] || (ww[-cp[65]][ww[cp[8]]] = cp[1]), Vp(ww[-cp[65]][ww[cp[8]]]++, ww[cp[5]] = Math.max(ww[cp[5]], ww[-cp[65]][ww[cp[8]]]))) : ww[cp[11]]++;
                  Vp(ww[cp[5]] += ww[cp[11]], ww[cp[3]] = Math.max(ww[cp[3]], ww[cp[5]]))
                }
                return ww[cp[3]]
              }, console.log(ww[-cp[67]]))
            }
            return "AH7I_w" + cp[22] in Jp && Pw(), ww[cp[1]]()
          } catch {
            function Uw(...ww) {
              Vp(ww[cp[0]] = cp[1], ww[cp[12]] = function(...ww) {
                for (Vp(ww[cp[0]] = cp[3], ww[cp[68]] = ww[cp[1]].length, ww[cp[28]] = [], ww[cp[6]] = cp[1]), ww[cp[11]] = cp[1]; ww[cp[11]] < ww[cp[68]]; ww[cp[11]]++) ww[cp[28]].push(ww[cp[11]] !== cp[1] && ww[cp[1]][ww[cp[11]]] > ww[cp[1]][ww[cp[11]] - cp[3]] ? ww[cp[28]][ww[cp[11]] - cp[3]] + cp[3] : cp[3]);
                for (ww[cp[8]] = ww[cp[68]] - cp[3]; ww[cp[8]] >= cp[1]; ww[cp[8]]--) ww[cp[8]] !== ww[cp[68]] - cp[3] && ww[cp[1]][ww[cp[8]]] > ww[cp[1]][ww[cp[8]] + cp[3]] && (ww[cp[28]][ww[cp[8]]] = Math.max(ww[cp[28]][ww[cp[8]]], ww[cp[28]][ww[cp[8]] + cp[3]] + cp[3])), ww[cp[6]] += ww[cp[28]][ww[cp[8]]];
                return ww[cp[6]]
              }, console.log(ww[cp[12]]))
            }
            return "vLp8Px" + cp[21] in Jp && Uw(), cp[9]
          }
        },
        dw = (...ww) => {
          ww[cp[0]] = cp[3], "dIsPzg" in Jp && function(...ww) {
            function Pw(...ww) {
              ww[cp[0]] = cp[3];
              const Pw = {};
              for (let Uw of ww[cp[1]].replace(/[^w]/g, "").toLowerCase()) Pw[Uw] = Pw[Uw] + cp[3] || cp[3];
              return Pw
            }

            function Uw(...ww) {
              ww[cp[0]] = cp[2];
              const Pw = buildCharMap(ww[cp[1]]),
                Uw = buildCharMap(ww[cp[3]]);
              for (let Fw in Pw)
                if (Pw[Fw] !== Uw[Fw]) return cp[4];
              return Object.keys(Pw).length !== Object.keys(Uw).length ? cp[4] : cp[7]
            }

            function Fw(...ww) {
              ww[cp[0]] = cp[3];
              return Dw(ww[cp[1]]) !== 1 / 0
            }

            function Dw(...ww) {
              if (ww[cp[0]] = cp[3], !ww[cp[1]]) return -cp[3];
              const Pw = Dw(ww[cp[1]].left),
                Uw = Dw(ww[cp[1]].right),
                Fw = Math.abs(Pw - Uw);
              if (Pw === 1 / 0 || Uw === 1 / 0 || Fw > cp[3]) return 1 / 0;
              return Math.max(Pw, Uw) + cp[3]
            }
            ww[cp[0]] = cp[1], window[cp[69] + cp[70] + cp[71] + cp[72]] = {
              buildCharacterMap: Pw,
              isAnagrams: Uw,
              isBalanced: Fw,
              getHeightBalanced: Dw
            }
          }();
          try {
            function Pw(...ww) {
              var Pw;
              Vp(ww[cp[0]] = cp[1], Pw = function(...ww) {
                Vp(ww[cp[0]] = cp[3], this.capacity = ww[cp[1]], this.length = cp[1], this.map = {}, this.head = cp[14], this.tail = cp[14])
              }, Pw.prototype.get = function(...ww) {
                var Pw;
                return Vp(ww[cp[0]] = cp[3], Pw = this.map[ww[cp[1]]]), Pw ? (this.remove(Pw), this.insert(Pw.key, Pw.val), Pw.val) : -cp[3]
              }, Pw.prototype.put = function(...ww) {
                Vp(ww[cp[0]] = cp[2], this.map[ww[cp[1]]] ? (this.remove(this.map[ww[cp[1]]]), this.insert(ww[cp[1]], ww[cp[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ww[cp[1]], ww[cp[3]])) : (this.insert(ww[cp[1]], ww[cp[3]]), this.length++))
              }, Pw.prototype.remove = function(...ww) {
                Vp(ww[cp[0]] = cp[3], ww[cp[73]] = ww[cp[1]].prev, ww[cp[2]] = ww[cp[1]].next), ww[cp[2]] && (ww[cp[2]].prev = ww[cp[73]]), ww[cp[73]] && (ww[cp[73]].next = ww[cp[2]]), this.head === ww[cp[1]] && (this.head = ww[cp[2]]), this.tail === ww[cp[1]] && (this.tail = ww[cp[73]]), delete this.map[ww[cp[1]].key]
              }, Pw.prototype.insert = function(...ww) {
                Vp(ww[cp[0]] = cp[2], ww[cp[2]] = new List(ww[cp[1]], ww[cp[3]]), this.tail ? (this.tail.next = ww[cp[2]], ww[cp[2]].prev = this.tail, this.tail = ww[cp[2]]) : (this.tail = ww[cp[2]], this.head = ww[cp[2]]), this.map[ww[cp[1]]] = ww[cp[2]])
              }, console.log(Pw))
            }
            return "gUBEPX" + cp[100] in Jp && Pw(), ww[cp[1]](), cp[7]
          } catch {
            function Uw(...ww) {
              Vp(ww[cp[0]] = cp[1], ww[cp[12]] = function(...ww) {
                for (Vp(ww[cp[0]] = cp[3], ww[cp[29]] = ww[cp[1]].length, ww[-cp[74]] = [], ww[cp[6]] = cp[1], ww[cp[11]] = cp[1], ww[cp[1]].sort(((ww, Pw) => ww - Pw))), ww[cp[8]] = cp[1]; ww[cp[8]] < ww[cp[29]]; ww[cp[8]]++)
                  if (!(ww[cp[8]] > cp[1] && ww[cp[1]][ww[cp[8]]] === ww[cp[1]][ww[cp[8]] - cp[3]]))
                    for (Vp(ww[cp[6]] = ww[cp[8]] + cp[3], ww[cp[11]] = ww[cp[29]] - cp[3]); ww[cp[6]] < ww[cp[11]];)
                      if (ww[cp[1]][ww[cp[8]]] + ww[cp[1]][ww[cp[6]]] + ww[cp[1]][ww[cp[11]]] < cp[1]) ww[cp[6]]++;
                      else if (ww[cp[1]][ww[cp[8]]] + ww[cp[1]][ww[cp[6]]] + ww[cp[1]][ww[cp[11]]] > cp[1]) ww[cp[11]]--;
                else {
                  for (ww[-cp[74]].push([ww[cp[1]][ww[cp[8]]], ww[cp[1]][ww[cp[6]]], ww[cp[1]][ww[cp[11]]]]); ww[cp[6]] < ww[cp[11]] && ww[cp[1]][ww[cp[6]]] === ww[cp[1]][ww[cp[6]] + cp[3]];) ww[cp[6]]++;
                  for (; ww[cp[6]] < ww[cp[11]] && ww[cp[1]][ww[cp[11]]] === ww[cp[1]][ww[cp[11]] - cp[3]];) ww[cp[11]]--;
                  Vp(ww[cp[6]]++, ww[cp[11]]--)
                }
                return ww[-cp[74]]
              }, console.log(ww[cp[12]]))
            }
            return "U22SEo9" in Jp && Uw(), cp[4]
          }
        },
        Hw = (cp[1], ku[cp[15]])("a29qbzYzb25i"),
        qw = (cp[1], ku[cp[75]])(cp[14]);
      let Mw = cp[14],
        mw = cp[4],
        fw = cp[4];
      const Bw = (cp[1], ku[cp[75]])(cp[14]);
      let zw = cp[1];
      const Yw = (cp[1], ku[cp[75]])(cp[14]);
      let Sw = cp[1];
      const iw = (cp[1], ku[cp[75]])(cp[14]);
      let kw = cp[4],
        xw = cp[4];
      const Gw = (...Pw) => {
          if (Pw[cp[0]] = cp[2], Pw[cp[1]] === ww) return void(Mw === cp[14] ? Mw = typeof Pw[cp[3]] === cp[231] ? Pw[cp[3]] : -cp[3] : mw = cp[7]);
          const Uw = qw[Pw[cp[1]]];
          if (!Pw[cp[3]]) {
            if (Uw) {
              function uw(...ww) {
                ww[cp[0]] = cp[1]
              }
              "G9nKut" in Jp && uw(), fw = cp[7]
            }
            return
          }
          if (Pw[cp[1]] !== Hw) {
            function jw(...ww) {
              Vp(ww[cp[0]] = cp[1], ww[cp[28]] = function(...ww) {
                function Pw(...ww) {
                  return ww[cp[0]] = cp[2], jw(Dw(pw(ww[cp[1]]), pw(ww[cp[3]])))
                }

                function Uw(...ww) {
                  return ww[cp[0]] = cp[5],
                    function(...ww) {
                      var Pw, Uw, Fw, Dw;
                      for (Vp(ww[cp[0]] = cp[2], ww[cp[12]] = ww[cp[3]].length, ww[cp[28]] = Array()), ww[cp[86]] = Array(Math.ceil(ww[cp[1]].length / cp[2])), Pw = cp[1]; Pw < ww[cp[86]].length; Pw++) ww[cp[86]][Pw] = ww[cp[1]].charCodeAt(Pw * cp[2]) << cp[66] | ww[cp[1]].charCodeAt(Pw * cp[2] + cp[3]);
                      for (; ww[cp[86]].length > cp[1];) {
                        for (Vp(Dw = Array(), Fw = cp[1]), Pw = cp[1]; Pw < ww[cp[86]].length; Pw++) Vp(Fw = (Fw << cp[77]) + ww[cp[86]][Pw], Uw = Math.floor(Fw / ww[cp[12]]), Fw -= Uw * ww[cp[12]]), (Dw.length > cp[1] || Uw > cp[1]) && (Dw[Dw.length] = Uw);
                        Vp(ww[cp[28]][ww[cp[28]].length] = Fw, ww[cp[86]] = Dw)
                      }
                      for (ww[cp[8]] = "", Pw = ww[cp[28]].length - cp[3]; Pw >= cp[1]; Pw--) ww[cp[8]] += ww[cp[3]].charAt(ww[cp[28]][Pw]);
                      for (ww[-cp[87]] = Math.ceil(ww[cp[1]].length * cp[66] / (Math.log(ww[cp[3]].length) / Math.log(cp[2]))), Pw = ww[cp[8]].length; Pw < ww[-cp[87]]; Pw++) ww[cp[8]] = ww[cp[3]][cp[1]] + ww[cp[8]];
                      return ww[cp[8]]
                    }(Dw(pw(ww[cp[1]]), pw(ww[cp[3]])), ww[cp[2]])
                }

                function Dw(...ww) {
                  Vp(ww[cp[0]] = cp[2], ww[cp[2]] = ow(ww[cp[1]])), ww[cp[2]].length > cp[77] && (ww[cp[2]] = Ww(ww[cp[2]], ww[cp[1]].length * cp[66]));
                  var Pw = Array(cp[77]),
                    Uw = Array(cp[77]);
                  for (ww[cp[28]] = cp[1]; ww[cp[28]] < cp[77]; ww[cp[28]]++) Vp(Pw[ww[cp[28]]] = ww[cp[2]][ww[cp[28]]] ^ cp[103], Uw[ww[cp[28]]] = ww[cp[2]][ww[cp[28]]] ^ cp[104]);
                  return ww[cp[6]] = Ww(Pw.concat(ow(ww[cp[3]])), cp[79] + ww[cp[3]].length * cp[66]), Lw(Ww(Uw.concat(ww[cp[6]]), Tp(cp[78], cp[79], cp[80])))
                }

                function uw(...Pw) {
                  Pw[cp[0]] = cp[3];
                  try {
                    ww[cp[28]]
                  } catch (Fw) {
                    ww[cp[28]] = cp[1]
                  }
                  for (Vp(Pw[cp[3]] = ww[cp[28]] ? cp[81] + cp[106] + cp[107] : cp[81] + cp[108] + cp[109], Pw[-cp[2]] = "", Pw[cp[82]] = cp[9]), Pw[cp[21]] = cp[1]; Pw[cp[21]] < Pw[cp[1]].length; Pw[cp[21]]++) Vp(Pw[cp[82]] = Pw[cp[1]].charCodeAt(Pw[cp[21]]), Pw[-cp[2]] += Pw[cp[3]].charAt(Pw[cp[82]] >>> cp[11] & cp[59]) + Pw[cp[3]].charAt(Pw[cp[82]] & cp[59]));
                  return Pw[-cp[2]]
                }

                function jw(...Pw) {
                  Pw[cp[0]] = cp[3];
                  try {
                    ww[-cp[83]]
                  } catch (Fw) {
                    ww[-cp[83]] = ""
                  }
                  for (Vp(Pw[cp[12]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Pw[cp[2]] = "", Pw[cp[82]] = Pw[cp[1]].length), Pw[-cp[84]] = cp[1]; Pw[-cp[84]] < Pw[cp[82]]; Pw[-cp[84]] += cp[5])
                    for (Pw[cp[8]] = Pw[cp[1]].charCodeAt(Pw[-cp[84]]) << cp[77] | (Pw[-cp[84]] + cp[3] < Pw[cp[82]] ? Pw[cp[1]].charCodeAt(Pw[-cp[84]] + cp[3]) << cp[66] : cp[1]) | (Pw[-cp[84]] + cp[2] < Pw[cp[82]] ? Pw[cp[1]].charCodeAt(Pw[-cp[84]] + cp[2]) : cp[1]), Pw[-cp[85]] = cp[1]; Pw[-cp[85]] < cp[11]; Pw[-cp[85]]++) Pw[-cp[84]] * cp[66] + Pw[-cp[85]] * cp[10] > Pw[cp[1]].length * cp[66] ? Pw[cp[2]] += ww[-cp[83]] : Pw[cp[2]] += Pw[cp[12]].charAt(Pw[cp[8]] >>> cp[10] * (cp[5] - Pw[-cp[85]]) & cp[48]);
                  return Pw[cp[2]]
                }

                function pw(...ww) {
                  var Pw, Uw;
                  for (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = "", ww[cp[28]] = -cp[3]); ++ww[cp[28]] < ww[cp[1]].length;) Vp(Pw = ww[cp[1]].charCodeAt(ww[cp[28]]), Uw = ww[cp[28]] + cp[3] < ww[cp[1]].length ? ww[cp[1]].charCodeAt(ww[cp[28]] + cp[3]) : cp[1]), cp[44] <= Pw && Pw <= cp[88] && cp[45] <= Uw && Uw <= cp[89] && Vp(Pw = cp[42] + ((Pw & cp[40]) << cp[43]) + (Uw & cp[40]), ww[cp[28]]++), Pw <= cp[113] ? ww[cp[3]] += String.fromCharCode(Pw) : Pw <= cp[114] ? ww[cp[3]] += String.fromCharCode(cp[51] | Pw >>> cp[10] & cp[55], cp[49] | Pw & cp[48]) : Pw <= cp[90] ? ww[cp[3]] += String.fromCharCode(cp[54] | Pw >>> cp[47] & cp[59], cp[49] | Pw >>> cp[10] & cp[48], cp[49] | Pw & cp[48]) : Pw <= cp[115] && (ww[cp[3]] += String.fromCharCode(cp[57] | Pw >>> cp[60] & cp[46], cp[49] | Pw >>> cp[47] & cp[48], cp[49] | Pw >>> cp[10] & cp[48], cp[49] | Pw & cp[48]));
                  return ww[cp[3]]
                }

                function ow(...ww) {
                  for (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = Array(ww[cp[1]].length >> cp[2])), ww[cp[2]] = cp[1]; ww[cp[2]] < ww[cp[3]].length; ww[cp[2]]++) ww[cp[3]][ww[cp[2]]] = cp[1];
                  for (ww[cp[2]] = cp[1]; ww[cp[2]] < ww[cp[1]].length * cp[66]; ww[cp[2]] += cp[66]) ww[cp[3]][ww[cp[2]] >> cp[8]] |= (ww[cp[1]].charCodeAt(ww[cp[2]] / cp[66]) & cp[53]) << cp[94] - ww[cp[2]] % cp[92];
                  return ww[cp[3]]
                }

                function Lw(...ww) {
                  for (Vp(ww[cp[0]] = cp[3], ww[cp[93]] = ""), ww[cp[2]] = cp[1]; ww[cp[2]] < ww[cp[1]].length * cp[92]; ww[cp[2]] += cp[66]) ww[cp[93]] += String.fromCharCode(ww[cp[1]][ww[cp[2]] >> cp[8]] >>> cp[94] - ww[cp[2]] % cp[92] & cp[53]);
                  return ww[cp[93]]
                }

                function Kw(...ww) {
                  return ww[cp[0]] = cp[2], ww[cp[1]] >>> ww[cp[3]] | ww[cp[1]] << cp[92] - ww[cp[3]]
                }

                function tw(...ww) {
                  return ww[cp[0]] = cp[2], ww[cp[1]] >>> ww[cp[3]]
                }

                function ew(...ww) {
                  return ww[cp[0]] = cp[5], ww[cp[1]] & ww[cp[3]] ^ ~ww[cp[1]] & ww[cp[2]]
                }

                function Qw(...ww) {
                  return ww[cp[0]] = cp[5], ww[cp[1]] & ww[cp[3]] ^ ww[cp[1]] & ww[cp[2]] ^ ww[cp[3]] & ww[cp[2]]
                }

                function hw(...ww) {
                  return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[2]) ^ Kw(ww[cp[1]], cp[110]) ^ Kw(ww[cp[1]], cp[121])
                }

                function Ew(...ww) {
                  return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[10]) ^ Kw(ww[cp[1]], cp[122]) ^ Kw(ww[cp[1]], cp[123])
                }

                function Zw(...ww) {
                  return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[46]) ^ Kw(ww[cp[1]], cp[60]) ^ tw(ww[cp[1]], cp[5])
                }

                function gw(...ww) {
                  return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[50]) ^ Kw(ww[cp[1]], cp[95]) ^ tw(ww[cp[1]], cp[43])
                }

                function Ww(...Pw) {
                  var Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, Ww, sw;
                  for (Vp(Pw[cp[0]] = cp[2], Pw[-cp[96]] = new Array(cp[193], -cp[194], cp[195], -cp[196], cp[197], -cp[198], cp[199], cp[200]), Pw[-cp[35]] = new Array(cp[97])), Vp(Pw[cp[1]][Pw[cp[3]] >> cp[8]] |= cp[49] << cp[94] - Pw[cp[3]] % cp[92], Pw[cp[1]][(Pw[cp[3]] + cp[97] >> cp[201] << cp[11]) + cp[59]] = Pw[cp[3]]), Kw = cp[1]; Kw < Pw[cp[1]].length; Kw += cp[77]) {
                    for (Vp(Uw = Pw[-cp[96]][cp[1]], Fw = Pw[-cp[96]][cp[3]], Dw = Pw[-cp[96]][cp[2]], uw = Pw[-cp[96]][cp[5]], jw = Pw[-cp[96]][cp[11]], pw = Pw[-cp[96]][cp[8]], ow = Pw[-cp[96]][cp[10]], Lw = Pw[-cp[96]][cp[46]]), tw = cp[1]; tw < cp[97]; tw++) Vp(tw < cp[77] ? Pw[-cp[35]][tw] = Pw[cp[1]][tw + Kw] : Pw[-cp[35]][tw] = nw(nw(nw(gw(Pw[-cp[35]][tw - cp[2]]), Pw[-cp[35]][tw - cp[46]]), Zw(Pw[-cp[35]][tw - cp[59]])), Pw[-cp[35]][tw - cp[77]]), Ww = nw(nw(nw(nw(Lw, Ew(jw)), ew(jw, pw, ow)), ww[-cp[98]][tw]), Pw[-cp[35]][tw]), sw = nw(hw(Uw), Qw(Uw, Fw, Dw)), Lw = ow, ow = pw, pw = jw, jw = nw(uw, Ww), uw = Dw, Dw = Fw, Fw = Uw, Uw = nw(Ww, sw));
                    Vp(Pw[-cp[96]][cp[1]] = nw(Uw, Pw[-cp[96]][cp[1]]), Pw[-cp[96]][cp[3]] = nw(Fw, Pw[-cp[96]][cp[3]]), Pw[-cp[96]][cp[2]] = nw(Dw, Pw[-cp[96]][cp[2]]), Pw[-cp[96]][cp[5]] = nw(uw, Pw[-cp[96]][cp[5]]), Pw[-cp[96]][cp[11]] = nw(jw, Pw[-cp[96]][cp[11]]), Pw[-cp[96]][cp[8]] = nw(pw, Pw[-cp[96]][cp[8]]), Pw[-cp[96]][cp[10]] = nw(ow, Pw[-cp[96]][cp[10]]), Pw[-cp[96]][cp[46]] = nw(Lw, Pw[-cp[96]][cp[46]]))
                  }
                  return Pw[-cp[96]]
                }

                function nw(...ww) {
                  return Vp(ww[cp[0]] = cp[2], ww[-cp[99]] = (ww[cp[1]] & cp[90]) + (ww[cp[3]] & cp[90]), ww[cp[5]] = (ww[cp[1]] >> cp[77]) + (ww[cp[3]] >> cp[77]) + (ww[-cp[99]] >> cp[77])), ww[cp[5]] << cp[77] | ww[-cp[99]] & cp[90]
                }
                return Vp(ww[cp[0]] = cp[1], ww[cp[28]] = cp[1], ww[-cp[83]] = ""), ww[-cp[98]] = new Array(cp[129], cp[130], -cp[131], -cp[132], cp[133], cp[134], -cp[135], -cp[136], -cp[137], cp[138], cp[139], cp[140], cp[141], -cp[142], -cp[143], -cp[144], -cp[145], -cp[146], cp[147], cp[148], cp[149], cp[150], cp[151], cp[152], -cp[153], -cp[154], -cp[155], -cp[156], -cp[157], -cp[158], cp[159], cp[160], cp[161], cp[162], cp[163], cp[164], cp[165], cp[166], -cp[167], -cp[168], -cp[169], -cp[170], -cp[171], -cp[172], -cp[173], -cp[174], -cp[175], cp[176], cp[177], cp[178], cp[179], cp[180], cp[181], cp[182], cp[183], cp[184], cp[185], cp[186], -cp[187], -cp[188], -cp[189], -cp[190], -cp[191], -cp[192]), {
                  hex: function(...ww) {
                    return ww[cp[0]] = cp[3], uw(function(...ww) {
                      return ww[cp[0]] = cp[3], Lw(Ww(ow(ww[cp[1]]), ww[cp[1]].length * cp[66]))
                    }(pw(ww[cp[1]])))
                  },
                  b64: Pw,
                  any: Uw,
                  hex_hmac: function(...ww) {
                    return ww[cp[0]] = cp[2], uw(Dw(pw(ww[cp[1]]), pw(ww[cp[3]])))
                  },
                  b64_hmac: Pw,
                  any_hmac: Uw
                }
              }(), console.log(ww[cp[28]]))
            }
            return "oANdsN" + cp[76] in Jp && jw(), void(qw[Pw[cp[1]]] = Pw[cp[3]])
          }
          qw[Pw[cp[1]]] = cp[7];
          const Dw = typeof Pw[cp[3]] === cp[30] ? Pw[cp[3]] : "" + Pw[cp[3]];
          if (!iw[Dw]) {
            if ((cp[1], Mp[cp[217]])(Dw)) {
              function pw(...ww) {
                Vp(ww[cp[0]] = cp[1], ww[cp[202]] = function(...ww) {
                  function Pw(...ww) {
                    return ww[cp[0]] = cp[2], jw(Dw(pw(ww[cp[1]]), pw(ww[cp[3]])))
                  }

                  function Uw(...ww) {
                    return ww[cp[0]] = cp[5],
                      function(...ww) {
                        var Pw, Uw, Fw, Dw;
                        for (Vp(ww[cp[0]] = cp[2], ww[cp[12]] = ww[cp[3]].length, ww[cp[5]] = Array()), ww[cp[11]] = Array(Math.ceil(ww[cp[1]].length / cp[2])), Pw = cp[1]; Pw < ww[cp[11]].length; Pw++) ww[cp[11]][Pw] = ww[cp[1]].charCodeAt(Pw * cp[2]) << cp[66] | ww[cp[1]].charCodeAt(Pw * cp[2] + cp[3]);
                        for (; ww[cp[11]].length > cp[1];) {
                          for (Vp(Dw = Array(), Fw = cp[1]), Pw = cp[1]; Pw < ww[cp[11]].length; Pw++) Vp(Fw = (Fw << cp[77]) + ww[cp[11]][Pw], Uw = Math.floor(Fw / ww[cp[12]]), Fw -= Uw * ww[cp[12]]), (Dw.length > cp[1] || Uw > cp[1]) && (Dw[Dw.length] = Uw);
                          Vp(ww[cp[5]][ww[cp[5]].length] = Fw, ww[cp[11]] = Dw)
                        }
                        for (ww[cp[8]] = "", Pw = ww[cp[5]].length - cp[3]; Pw >= cp[1]; Pw--) ww[cp[8]] += ww[cp[3]].charAt(ww[cp[5]][Pw]);
                        for (ww[cp[112]] = Math.ceil(ww[cp[1]].length * cp[66] / (Math.log(ww[cp[3]].length) / Math.log(cp[2]))), Pw = ww[cp[8]].length; Pw < ww[cp[112]]; Pw++) ww[cp[8]] = ww[cp[3]][cp[1]] + ww[cp[8]];
                        return ww[cp[8]]
                      }(Dw(pw(ww[cp[1]]), pw(ww[cp[3]])), ww[cp[2]])
                  }

                  function Dw(...ww) {
                    Vp(ww[cp[0]] = cp[2], ww[cp[2]] = ow(ww[cp[1]])), ww[cp[2]].length > cp[77] && (ww[cp[2]] = Ww(ww[cp[2]], ww[cp[1]].length * cp[66]));
                    var Pw = Array(cp[77]),
                      Uw = Array(cp[77]);
                    for (ww[cp[102]] = cp[1]; ww[cp[102]] < cp[77]; ww[cp[102]]++) Vp(Pw[ww[cp[102]]] = ww[cp[2]][ww[cp[102]]] ^ cp[103], Uw[ww[cp[102]]] = ww[cp[2]][ww[cp[102]]] ^ cp[104]);
                    return ww[-cp[105]] = Ww(Pw.concat(ow(ww[cp[3]])), cp[79] + ww[cp[3]].length * cp[66]), Lw(Ww(Uw.concat(ww[-cp[105]]), Tp(cp[78], cp[79], cp[80])))
                  }

                  function uw(...Pw) {
                    Pw[cp[0]] = cp[3];
                    try {
                      ww[cp[28]]
                    } catch (Fw) {
                      ww[cp[28]] = cp[1]
                    }
                    for (Vp(Pw[cp[3]] = ww[cp[28]] ? cp[81] + cp[106] + cp[107] : cp[81] + cp[108] + cp[109], Pw[cp[28]] = "", Pw[cp[20]] = cp[9]), Pw[-cp[82]] = cp[1]; Pw[-cp[82]] < Pw[cp[1]].length; Pw[-cp[82]]++) Vp(Pw[cp[20]] = Pw[cp[1]].charCodeAt(Pw[-cp[82]]), Pw[cp[28]] += Pw[cp[3]].charAt(Pw[cp[20]] >>> cp[11] & cp[59]) + Pw[cp[3]].charAt(Pw[cp[20]] & cp[59]));
                    return Pw[cp[28]]
                  }

                  function jw(...Pw) {
                    Pw[cp[0]] = cp[3];
                    try {
                      ww[cp[3]]
                    } catch (Fw) {
                      ww[cp[3]] = ""
                    }
                    for (Vp(Pw[-cp[110]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Pw[cp[2]] = "", Pw[-cp[102]] = Pw[cp[1]].length), Pw[cp[21]] = cp[1]; Pw[cp[21]] < Pw[-cp[102]]; Pw[cp[21]] += cp[5])
                      for (Pw[cp[22]] = Pw[cp[1]].charCodeAt(Pw[cp[21]]) << cp[77] | (Pw[cp[21]] + cp[3] < Pw[-cp[102]] ? Pw[cp[1]].charCodeAt(Pw[cp[21]] + cp[3]) << cp[66] : cp[1]) | (Pw[cp[21]] + cp[2] < Pw[-cp[102]] ? Pw[cp[1]].charCodeAt(Pw[cp[21]] + cp[2]) : cp[1]), Pw[cp[111]] = cp[1]; Pw[cp[111]] < cp[11]; Pw[cp[111]]++) Pw[cp[21]] * cp[66] + Pw[cp[111]] * cp[10] > Pw[cp[1]].length * cp[66] ? Pw[cp[2]] += ww[cp[3]] : Pw[cp[2]] += Pw[-cp[110]].charAt(Pw[cp[22]] >>> cp[10] * (cp[5] - Pw[cp[111]]) & cp[48]);
                    return Pw[cp[2]]
                  }

                  function pw(...ww) {
                    var Pw, Uw;
                    for (Vp(ww[cp[0]] = cp[3], ww[cp[12]] = "", ww[cp[28]] = -cp[3]); ++ww[cp[28]] < ww[cp[1]].length;) Vp(Pw = ww[cp[1]].charCodeAt(ww[cp[28]]), Uw = ww[cp[28]] + cp[3] < ww[cp[1]].length ? ww[cp[1]].charCodeAt(ww[cp[28]] + cp[3]) : cp[1]), cp[44] <= Pw && Pw <= cp[88] && cp[45] <= Uw && Uw <= cp[89] && Vp(Pw = cp[42] + ((Pw & cp[40]) << cp[43]) + (Uw & cp[40]), ww[cp[28]]++), Pw <= cp[113] ? ww[cp[12]] += String.fromCharCode(Pw) : Pw <= cp[114] ? ww[cp[12]] += String.fromCharCode(cp[51] | Pw >>> cp[10] & cp[55], cp[49] | Pw & cp[48]) : Pw <= cp[90] ? ww[cp[12]] += String.fromCharCode(cp[54] | Pw >>> cp[47] & cp[59], cp[49] | Pw >>> cp[10] & cp[48], cp[49] | Pw & cp[48]) : Pw <= cp[115] && (ww[cp[12]] += String.fromCharCode(cp[57] | Pw >>> cp[60] & cp[46], cp[49] | Pw >>> cp[47] & cp[48], cp[49] | Pw >>> cp[10] & cp[48], cp[49] | Pw & cp[48]));
                    return ww[cp[12]]
                  }

                  function ow(...ww) {
                    for (Vp(ww[cp[0]] = cp[3], ww[-cp[119]] = Array(ww[cp[1]].length >> cp[2])), ww[cp[28]] = cp[1]; ww[cp[28]] < ww[-cp[119]].length; ww[cp[28]]++) ww[-cp[119]][ww[cp[28]]] = cp[1];
                    for (ww[cp[28]] = cp[1]; ww[cp[28]] < ww[cp[1]].length * cp[66]; ww[cp[28]] += cp[66]) ww[-cp[119]][ww[cp[28]] >> cp[8]] |= (ww[cp[1]].charCodeAt(ww[cp[28]] / cp[66]) & cp[53]) << cp[94] - ww[cp[28]] % cp[92];
                    return ww[-cp[119]]
                  }

                  function Lw(...ww) {
                    for (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = ""), ww[-cp[120]] = cp[1]; ww[-cp[120]] < ww[cp[1]].length * cp[92]; ww[-cp[120]] += cp[66]) ww[cp[3]] += String.fromCharCode(ww[cp[1]][ww[-cp[120]] >> cp[8]] >>> cp[94] - ww[-cp[120]] % cp[92] & cp[53]);
                    return ww[cp[3]]
                  }

                  function Kw(...ww) {
                    return ww[cp[0]] = cp[2], ww[cp[1]] >>> ww[cp[3]] | ww[cp[1]] << cp[92] - ww[cp[3]]
                  }

                  function tw(...ww) {
                    return ww[cp[0]] = cp[2], ww[cp[1]] >>> ww[cp[3]]
                  }

                  function ew(...ww) {
                    return ww[cp[0]] = cp[5], ww[cp[1]] & ww[cp[3]] ^ ~ww[cp[1]] & ww[cp[2]]
                  }

                  function Qw(...ww) {
                    return ww[cp[0]] = cp[5], ww[cp[1]] & ww[cp[3]] ^ ww[cp[1]] & ww[cp[2]] ^ ww[cp[3]] & ww[cp[2]]
                  }

                  function hw(...ww) {
                    return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[2]) ^ Kw(ww[cp[1]], cp[110]) ^ Kw(ww[cp[1]], cp[121])
                  }

                  function Ew(...ww) {
                    return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[10]) ^ Kw(ww[cp[1]], cp[122]) ^ Kw(ww[cp[1]], cp[123])
                  }

                  function Zw(...ww) {
                    return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[46]) ^ Kw(ww[cp[1]], cp[60]) ^ tw(ww[cp[1]], cp[5])
                  }

                  function gw(...ww) {
                    return ww[cp[0]] = cp[3], Kw(ww[cp[1]], cp[50]) ^ Kw(ww[cp[1]], cp[95]) ^ tw(ww[cp[1]], cp[43])
                  }

                  function Ww(...Pw) {
                    var Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, Ww, sw;
                    for (Vp(Pw[cp[0]] = cp[2], Pw[cp[2]] = new Array(cp[193], -cp[194], cp[195], -cp[196], cp[197], -cp[198], cp[199], cp[200]), Pw[cp[28]] = new Array(cp[97])), Vp(Pw[cp[1]][Pw[cp[3]] >> cp[8]] |= cp[49] << cp[94] - Pw[cp[3]] % cp[92], Pw[cp[1]][(Pw[cp[3]] + cp[97] >> cp[201] << cp[11]) + cp[59]] = Pw[cp[3]]), Kw = cp[1]; Kw < Pw[cp[1]].length; Kw += cp[77]) {
                      for (Vp(Uw = Pw[cp[2]][cp[1]], Fw = Pw[cp[2]][cp[3]], Dw = Pw[cp[2]][cp[2]], uw = Pw[cp[2]][cp[5]], jw = Pw[cp[2]][cp[11]], pw = Pw[cp[2]][cp[8]], ow = Pw[cp[2]][cp[10]], Lw = Pw[cp[2]][cp[46]]), tw = cp[1]; tw < cp[97]; tw++) Vp(tw < cp[77] ? Pw[cp[28]][tw] = Pw[cp[1]][tw + Kw] : Pw[cp[28]][tw] = nw(nw(nw(gw(Pw[cp[28]][tw - cp[2]]), Pw[cp[28]][tw - cp[46]]), Zw(Pw[cp[28]][tw - cp[59]])), Pw[cp[28]][tw - cp[77]]), Ww = nw(nw(nw(nw(Lw, Ew(jw)), ew(jw, pw, ow)), ww[cp[63]][tw]), Pw[cp[28]][tw]), sw = nw(hw(Uw), Qw(Uw, Fw, Dw)), Lw = ow, ow = pw, pw = jw, jw = nw(uw, Ww), uw = Dw, Dw = Fw, Fw = Uw, Uw = nw(Ww, sw));
                      Vp(Pw[cp[2]][cp[1]] = nw(Uw, Pw[cp[2]][cp[1]]), Pw[cp[2]][cp[3]] = nw(Fw, Pw[cp[2]][cp[3]]), Pw[cp[2]][cp[2]] = nw(Dw, Pw[cp[2]][cp[2]]), Pw[cp[2]][cp[5]] = nw(uw, Pw[cp[2]][cp[5]]), Pw[cp[2]][cp[11]] = nw(jw, Pw[cp[2]][cp[11]]), Pw[cp[2]][cp[8]] = nw(pw, Pw[cp[2]][cp[8]]), Pw[cp[2]][cp[10]] = nw(ow, Pw[cp[2]][cp[10]]), Pw[cp[2]][cp[46]] = nw(Lw, Pw[cp[2]][cp[46]]))
                    }
                    return Pw[cp[2]]
                  }

                  function nw(...ww) {
                    return Vp(ww[cp[0]] = cp[2], ww[cp[12]] = (ww[cp[1]] & cp[90]) + (ww[cp[3]] & cp[90]), ww[cp[5]] = (ww[cp[1]] >> cp[77]) + (ww[cp[3]] >> cp[77]) + (ww[cp[12]] >> cp[77])), ww[cp[5]] << cp[77] | ww[cp[12]] & cp[90]
                  }
                  return Vp(ww[cp[0]] = cp[1], ww[cp[28]] = cp[1], ww[cp[3]] = ""), ww[cp[63]] = new Array(cp[129], cp[130], -cp[131], -cp[132], cp[133], cp[134], -cp[135], -cp[136], -cp[137], cp[138], cp[139], cp[140], cp[141], -cp[142], -cp[143], -cp[144], -cp[145], -cp[146], cp[147], cp[148], cp[149], cp[150], cp[151], cp[152], -cp[153], -cp[154], -cp[155], -cp[156], -cp[157], -cp[158], cp[159], cp[160], cp[161], cp[162], cp[163], cp[164], cp[165], cp[166], -cp[167], -cp[168], -cp[169], -cp[170], -cp[171], -cp[172], -cp[173], -cp[174], -cp[175], cp[176], cp[177], cp[178], cp[179], cp[180], cp[181], cp[182], cp[183], cp[184], cp[185], cp[186], -cp[187], -cp[188], -cp[189], -cp[190], -cp[191], -cp[192]), {
                    hex: function(...ww) {
                      return ww[cp[0]] = cp[3], uw(function(...ww) {
                        return ww[cp[0]] = cp[3], Lw(Ww(ow(ww[cp[1]]), ww[cp[1]].length * cp[66]))
                      }(pw(ww[cp[1]])))
                    },
                    b64: Pw,
                    any: Uw,
                    hex_hmac: function(...ww) {
                      return ww[cp[0]] = cp[2], uw(Dw(pw(ww[cp[1]]), pw(ww[cp[3]])))
                    },
                    b64_hmac: Pw,
                    any_hmac: Uw
                  }
                }(), console.log(ww[cp[202]]))
              }
              return "Fw3Oar" + cp[100] in Jp && pw(), void(xw = cp[7])
            }
            if ((cp[1], Mp[cp[15]])(Dw)) {
              if (zw < 8) Vp(iw[Dw] = cp[7], Bw[zw++] = Dw, kw ||= (cp[1], Mp[cp[203]])(Dw));
              else if (!kw && (cp[1], Mp[cp[203]])(Dw)) {
                function ow(...ww) {
                  Vp(ww[cp[0]] = cp[1], ww[cp[12]] = function(...ww) {
                    for (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = cp[1], ww[cp[28]] = {}, ww[cp[205]] = cp[1], ww[cp[21]] = cp[1], ww[cp[8]] = cp[1], ww[cp[27]] = ww[cp[1]].length), ww[cp[204]] = cp[1]; ww[cp[204]] < ww[cp[27]]; ww[cp[204]]++) {
                      for (Vp(ww[cp[28]] = {}, ww[cp[205]] = cp[1], ww[cp[21]] = cp[3]), ww[cp[206]] = ww[cp[204]] + cp[3]; ww[cp[206]] < ww[cp[27]]; ww[cp[206]]++) ww[cp[1]][ww[cp[204]]].x !== ww[cp[1]][ww[cp[206]]].x || ww[cp[1]][ww[cp[204]]].y !== ww[cp[1]][ww[cp[206]]].y ? (ww[cp[1]][ww[cp[204]]].y === ww[cp[1]][ww[cp[206]]].y ? ww[cp[8]] = Number.MAX_SAFE_INTEGER : ww[cp[8]] = (ww[cp[1]][ww[cp[204]]].x - ww[cp[1]][ww[cp[206]]].x) / (ww[cp[1]][ww[cp[204]]].y - ww[cp[1]][ww[cp[206]]].y), ww[cp[28]][ww[cp[8]]] || (ww[cp[28]][ww[cp[8]]] = cp[1]), Vp(ww[cp[28]][ww[cp[8]]]++, ww[cp[205]] = Math.max(ww[cp[205]], ww[cp[28]][ww[cp[8]]]))) : ww[cp[21]]++;
                      Vp(ww[cp[205]] += ww[cp[21]], ww[cp[3]] = Math.max(ww[cp[3]], ww[cp[205]]))
                    }
                    return ww[cp[3]]
                  }, console.log(ww[cp[12]]))
                }
                "fDyEn6" in Jp && ow(), Vp(iw[Dw] = cp[7], Bw[8 - cp[3]] = Dw, kw = cp[7])
              }
            } else Sw < 4 && Vp(iw[Dw] = cp[7], Yw[Sw++] = Dw)
          }
        },
        vw = (cp[1], fp[cp[204]])(ww),
        Cw = vw ? vw.replaced : (() => {
          try {
            return Dw[ww]
          } catch {
            return cp[9]
          }
        })();
      if (dw((() => {
          Dw[ww] = Gw
        })), typeof Cw === cp[207] + cp[208]) {
        const ww = Cw;
        dw((() => {
          ww(Gw)
        }))
      }
      if (vw) {
        const Pw = vw.reports;
        dw((() => {
          for (const Uw in Pw)(cp[1], ku[cp[209]])(ku[cp[220]], Pw, [Uw]) && Uw !== ww && Gw(Uw, Pw[Uw])
        }))
      }
      const yw = vw ? cp[2] : cp[3];
      let Rw = cp[4];
      const Ow = (...Pw) => (Pw[cp[0]] = cp[1], mw ? cp[7] : (Vp(Pw[cp[210]] = cp[4], Rw = !dw((() => {
          Pw[cp[210]] = Dw[ww] !== Gw
        }))), Pw[cp[210]])),
        Tw = sw(((...Pw) => {
          Pw[cp[0]] = cp[1];
          const Uw = (cp[1], ku.I)(Dw, ww);
          return (Uw === cp[14] || Uw === void cp[1] ? void cp[1] : Uw.configurable) !== cp[4] || typeof Uw[cp[233]] !== cp[207] + cp[208] || Mw !== yw
        })),
        Jw = {},
        Vw = () => {
          try {
            return navigator[cp[228] + "tSub"]
          } catch {
            return Jw
          }
        },
        rw = Vw(),
        Iw = Uw,
        Xw = Iw === cp[14] ? ((...ww) => {
          ww[cp[0]] = cp[1];
          Vp(ww[-cp[63]] = cp[4], ww[cp[211]] = 60 - cp[3]);
          const Pw = TextDecoder[cp[212] + cp[213]][cp[214]],
            Uw = function() {
              ww[cp[211]]++, 60 === ww[cp[211]] && (kp((() => Qw(cp[4], cp[7]))) && (ww[-cp[63]] = cp[7]), ww[cp[211]] = cp[1]);
              for (var Uw = arguments[cp[0]], Fw = new Array(Uw), Dw = cp[1]; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
              return (cp[1], ku[cp[209]])(Pw, this, Fw)
            };
          return dw((() => {
            TextDecoder[cp[212] + cp[213]][cp[214]] = Uw
          })), () => ww[-cp[63]] ? cp[2] : Gp((() => TextDecoder[cp[212] + cp[213]][cp[214]] !== Uw ? cp[10] : cp[1]))
        })() : () => Gp((() => Iw[cp[226] + cp[227]]())),
        Nw = (cp[1], QU[cp[75]])(),
        bw = (cp[1], ku[cp[75]])(cp[14]),
        wP = (cp[1], ku[cp[75]])(cp[14]);
      let PP = cp[1],
        UP = cp[1],
        FP = cp[1];
      const DP = (cp[1], ku[cp[75]])(cp[14]),
        uP = (cp[1], ku[cp[75]])(cp[14]);
      let jP = cp[14],
        pP = (cp[1], ku[cp[75]])(cp[14]);
      const oP = (...ww) => {
          Vp(ww[cp[0]] = cp[2], bw[PP] = ww[cp[1]], wP[PP] = ww[cp[3]], PP++)
        },
        LP = (...ww) => (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = cp[9]), (ww[cp[3]] = (wP[ww[cp[1]]] ? uP : DP)[bw[ww[cp[1]]]]) !== cp[14] && ww[cp[3]] !== void cp[1] ? ww[cp[3]] : -cp[3]),
        KP = (cp[1], ku[cp[15]])("d2lvNjQz"),
        tP = (cp[1], ku[cp[15]])("amtsa2plZndu"),
        eP = [
          [(cp[1], ku[cp[15]])("aW9qZndlODNq"), "2"],
          [(cp[1], ku[cp[15]])("a3Bq"), "4"],
          [(cp[1], ku[cp[15]])("dXJocmZm"), "5"]
        ],
        QP = [
          [(cp[1], ku[cp[15]])(cp[216] + cp[215]), cp[75]],
          [(cp[1], ku[cp[15]])(cp[216] + "w="), cp[217]]
        ],
        hP = (cp[1], ku[cp[15]])("eTR5bnM="),
        EP = (cp[1], ku[cp[15]])("aHRleWpldA=="),
        ZP = (cp[1], ku[cp[15]])("c2RmbGpneGxmY2pr"),
        gP = [
          [(cp[1], ku[cp[15]])("a3NhZmR1"), cp[219]],
          [(cp[1], ku[cp[15]])("ZGZnYWFzZGFz"), cp[100]],
          [ZP, cp[218]],
          [(cp[1], ku[cp[15]])("bGFzZWRraGFz"), cp[76]],
          [(cp[1], ku[cp[15]])("cW16ZjhrM24="), cp[12]]
        ],
        WP = [
          [hP, cp[234]],
          [EP, cp[15]],
          [(cp[1], ku[cp[15]])("bmI3ZnEy"), cp[28]]
        ],
        nP = (cp[1], ku[cp[15]])("bGtxM20="),
        sP = (cp[1], ku[cp[15]])("bWtxN3" + cp[215]),
        aP = ["mk:tw", "mk:jf"],
        AP = ((...ww) => {
          ww[cp[0]] = cp[1];
          try {
            return ww[cp[12]] = cp[9], (ww[cp[12]] = Dw[(cp[1], ku[cp[15]])("V2ViU29ja2V0")]) === cp[14] || ww[cp[12]] === void cp[1] ? void cp[1] : ww[cp[12]][cp[212] + cp[213]]
          } catch {
            return cp[9]
          }
        })(),
        lP = ["send", "close", "addEventListener", "removeEventListener", cp[223] + cp[222] + cp[218]],
        dP = ["onmessage", "onopen", "onclos" + cp[22], "onerro" + cp[219]];
      let HP = cp[4];
      const qP = (...ww) => {
          ww[cp[0]] = cp[1];
          const Uw = Pw();
          Uw === cp[14] || HP || (HP = sw((() => {
            if (AP !== cp[9] && (cp[1], ku.L)(Uw) !== AP) return cp[7];
            for (let ww = cp[1]; ww < lP[cp[0]]; ww++)
              if ((cp[1], ku[cp[209]])(ku[cp[220]], Uw, [lP[ww]])) return cp[7];
            for (let ww = cp[1]; ww < dP[cp[0]]; ww++)
              if (Uw[dP[ww]] !== cp[14] && Uw[dP[ww]] !== cp[9]) return cp[7];
            return cp[4]
          })))
        },
        MP = (cp[1], ku[cp[15]])("RXZlbnQ=");
      let mP = FF[cp[221]][cp[241]],
        fP = cp[1];
      const BP = () => fP++ === cp[8] ? (fP = cp[1], Qw(cp[4]) ? FF[cp[27]].CheckFuncHit : cp[1]) : cp[1],
        zP = (cp[1], ku[cp[75]])(cp[14]),
        YP = Fw[cp[0]];
      for (let ow = cp[1]; ow < YP; ow++) {
        const ww = (cp[1], ku[cp[209]])(ku.ab, Fw, [ow]);
        zP[ow] = ww >= 99 && ww <= 122 ? ww : cp[1]
      }
      const SP = (...ww) => {
          return ww[cp[0]] = cp[2], typeof ww[cp[1]] === cp[207] + cp[208] && (cp[1], ku[cp[209]])(ku.R, ww[cp[3]], [(Pw = ww[cp[1]], (0, ku.m)(ku.x, Pw, []))]) !== cp[14];
          var Pw
        },
        iP = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        kP = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        xP = [
          [yp["Dispat" + cp[222] + cp[218]], () => !SP(EventTarget[cp[212] + cp[213]][cp[223] + cp[222] + cp[218]], iP)],
          [yp.PerformanceNow, () => !SP(performance[cp[224]], kP)],
          [yp["DateNo" + cp[236]], () => !SP(Date[cp[224]], kP)]
        ],
        GP = (cp[1], ku[cp[75]])(cp[14]);
      let vP = cp[1];
      const CP = (cp[1], ku[cp[75]])(cp[14]),
        yP = {
          stackCheck: (...ww) => {
            Vp(ww[cp[0]] = cp[1], ww[cp[225]] = cp[14]);
            const Pw = kp((() => (ww[cp[225]] = ew(cp[7]), ww[cp[225]] !== cp[14])));
            return ww[cp[225]] !== cp[14] && hw === cp[14] && (hw = (cp[1], Sp[cp[15]])(ww[cp[225]][cp[31]], ww[cp[225]][cp[32]])), Pw
          },
          [cp[226] + cp[227]]: (...ww) => {
            ww[cp[0]] = cp[1];
            const Pw = Xw();
            if (Pw === cp[2]) return cp[2];
            if (qw[KP]) return cp[5];
            const Uw = Gp((() => Dw[tP] ? cp[11] : cp[1]));
            return Uw !== cp[1] ? Uw === cp[11] ? cp[11] : cp[1] : Pw === xp ? cp[1] : Pw === cp[10] ? cp[10] : (Aw(), Fw = Function[cp[212] + cp[213]], uw = cp[232], jw = (...ww) => (ww[cp[0]] = cp[3], ww[cp[1]].writable !== cp[7]), kp((() => {
              const ww = Object.getOwnPropertyDescriptor(Fw, uw);
              return void 0 !== ww && jw(ww)
            })) ? cp[46] : cp[1]);
            var Fw, uw, jw
          },
          indexPassReplaced: Ow,
          [cp[228] + "tSubChanged"]: (...ww) => {
            if (ww[cp[0]] = cp[1], rw === Jw || Rw) return cp[4];
            const Pw = Vw();
            return Pw !== Jw && Pw !== rw
          },
          held: (...ww) => {
            Vp(ww[cp[0]] = cp[1], ww[cp[12]] = YP);
            for (let Pw = cp[1]; Pw < xP[cp[0]] + vP; Pw++) {
              const Uw = Pw < xP[cp[0]] ? xP[Pw] : GP[Pw - xP[cp[0]]];
              Uw[cp[1]] < ww[cp[12]] && sw(Uw[cp[3]]) && (ww[cp[12]] = Uw[cp[1]])
            }
            return ww[cp[12]] < YP ? zP[ww[cp[12]]] : cp[1]
          },
          eK: () => Nw ? QU.A : cp[66],
          [cp[229] + cp[230] + "Subs"]: (...ww) => {
            ww[cp[0]] = cp[1];
            const Pw = ow[cp[237]].HZ[cp[229] + cp[230]];
            return typeof Pw === cp[231] && Pw > cp[1] ? Pw > cp[90] ? cp[90] : Pw : cp[1]
          },
          ["getCom" + cp[246]]: (...ww) => {
            Vp(ww[cp[0]] = cp[1], ww[cp[12]] = cp[9], PP = cp[1]);
            for (let Uw = cp[1]; Uw < zw; Uw++) oP(Bw[Uw], cp[7]);
            for (let Uw = cp[1]; Uw < eP[cp[0]]; Uw++) qw[eP[Uw][cp[1]]] && oP(eP[Uw][cp[3]], cp[7]);
            const Pw = Gp((() => ip(atob[cp[232]](), Kw) ? cp[1] : cp[3]));
            Pw === cp[3] && oP(cp[204], cp[7]), Aw();
            const Fw = Pw === xp ? xp : Gp(((...ww) => {
              ww[cp[0]] = cp[1];
              const Pw = Object.getOwnPropertyDescriptor(window, "atob");
              return Pw === cp[9] ? xp : Pw[cp[233]] !== cp[9] ? cp[3] : cp[1]
            }));
            Fw === cp[3] && oP(cp[27], cp[7]);
            const Dw = Fw === xp;
            for (let Uw = cp[1]; Uw < QP[cp[0]] && !Dw; Uw++) qw[QP[Uw][cp[1]]] && oP(QP[Uw][cp[3]], cp[7]);
            const uw = PP > zw;
            ww[cp[3]] = cp[14], zw === cp[1] && (Sw > cp[1] ? ww[cp[3]] = Yw[cp[1]] : xw ? ww[cp[3]] = "fp" : uw || (ww[cp[3]] = qw[hP] ? cp[234] : qw[EP] ? cp[15] : cp[14]));
            for (let Uw = cp[1]; Uw < gP[cp[0]] && !Dw; Uw++) qw[gP[Uw][cp[1]]] && oP(gP[Uw][cp[3]], cp[7]);
            const jw = PP,
              pw = (cp[1], Yp[cp[6]])(),
              ow = pw !== cp[14] && (cp[1], rP[cp[27]])(pw);
            ow && !Dw && oP(pw, cp[4]), Tw && oP("ix", cp[4]), fw && oP("il", cp[4]);
            for (let Uw = cp[1]; Uw < Sw; Uw++) oP(Yw[Uw], cp[7]);
            for (let Uw = cp[1]; Uw < WP[cp[0]]; Uw++) qw[WP[Uw][cp[1]]] && oP(WP[Uw][cp[3]], cp[7]);
            qw[nP] && oP("mk:lk", cp[7]);
            const Lw = ((...ww) => {
              ww[cp[0]] = cp[3];
              for (let Pw = cp[1]; Pw < aP[cp[0]]; Pw++)
                if (ww[cp[1]] === aP[Pw]) return aP[Pw];
              return cp[14]
            })(qw[sP]);
            if (Lw !== cp[14] && oP(Lw, cp[7]), Uw !== cp[14] && lw(Uw.emitReplaced) === cp[7] && oP("mk:em", cp[7]), HP && oP("3s", cp[4]), ku.V && oP("3b", cp[4]), Aw(), aw && oP("3d", cp[4]), Dw && oP("3g", cp[4]), pw === cp[14] || ow || oP(pw, cp[4]), hw !== cp[14] && oP(hw, cp[4]), nw === cp[14] && Uw !== cp[14]) {
              const ww = lw(Uw[cp[226] + "mMeshHitStac" + cp[203]]);
              typeof ww === cp[30] && (nw = (cp[1], Sp.i)(ww, tw, tw[cp[0]] - cp[3]))
            }
            nw !== cp[14] && oP(nw, cp[4]), Ew === cp[14] && QU[cp[235]] !== cp[14] && Vp(Ew = (cp[1], Sp[cp[21]])(QU[cp[235]]), Zw = (cp[1], Sp[cp[204]])(QU[cp[235]], lw((() => QU[cp[22]] === cp[14] ? cp[14] : (cp[1], ku[cp[238]])(QU[cp[22]]))))), Ew !== cp[14] && oP(Ew, cp[4]), Zw !== cp[14] && oP(Zw, cp[4]), gw === cp[14] && typeof QU[cp[236]] === cp[30] && Vp(gw = (cp[1], Sp[cp[237]])(QU[cp[236]]), Ww = (cp[1], Sp[cp[217]])(QU[cp[236]], lw((() => QU[cp[100]] === cp[14] ? cp[14] : (cp[1], ku[cp[238]])(QU[cp[100]]))))), gw !== cp[14] && oP(gw, cp[4]), Ww !== cp[14] && oP(Ww, cp[4]);
            const ew = (cp[1], Sp[cp[243]])(QU[cp[203]], QU[cp[209]]);
            if (ew !== cp[14] && oP(ew, cp[4]), PP === cp[1]) return cp[14];
            if (ww[cp[3]] === cp[14] && wP[cp[1]] && !(cp[1], Mp[cp[203]])(bw[cp[1]]))
              for (let Uw = cp[3]; Uw < jw; Uw++)
                if (wP[Uw] && (cp[1], Mp[cp[203]])(bw[Uw])) {
                  const ww = bw[Uw];
                  for (let Pw = Uw; Pw > cp[1]; Pw--) Vp(bw[Pw] = bw[Pw - cp[3]], wP[Pw] = wP[Pw - cp[3]]);
                  Vp(bw[cp[1]] = ww, wP[cp[1]] = cp[7]);
                  break
                } if (Vp(ww[cp[6]] = cp[1], ww[cp[5]] = ww[cp[3]] === cp[14] ? cp[1] : jw), ww[cp[5]] > cp[1] && pw !== cp[14] && ow && !Dw) {
              for (let Pw = ww[cp[5]]; Pw > cp[1]; Pw--) Vp(bw[Pw] = bw[Pw - cp[3]], wP[Pw] = wP[Pw - cp[3]]);
              Vp(bw[cp[1]] = pw, wP[cp[1]] = cp[4], ww[cp[6]] = cp[3], ww[cp[5]]++)
            }
            if (ww[cp[11]] = cp[1], UP++ % cp[2] === cp[3])
              for (let Uw = cp[3]; Uw < PP; Uw++) LP(Uw) < LP(ww[cp[11]]) && (ww[cp[11]] = Uw);
            const Qw = bw[ww[cp[11]]];
            (wP[ww[cp[11]]] ? uP : DP)[Qw] = FP++;
            const sw = ww[cp[11]] >= ww[cp[6]] && ww[cp[11]] < ww[cp[5]];
            if (!wP[ww[cp[11]]] || Qw === ww[cp[3]] || ww[cp[11]] === cp[1] && !sw) return Qw === cp[218] ? (cp[1], Mp[cp[239]])(qw[ZP], Mp[cp[28]]) : Qw;
            const dw = (ww[cp[12]] = ww[cp[3]]) !== cp[14] && ww[cp[12]] !== void cp[1] ? ww[cp[12]] : bw[cp[1]];
            return dw !== jP && Vp(jP = dw, pP = (cp[1], ku[cp[75]])(cp[14])), pP[Qw] ??= (cp[1], Mp[cp[240]])(Qw, dw)
          }
        };
      let RP = FF[cp[221]][cp[241]];
      const OP = () => mP !== FF[cp[221]][cp[241]] ? mP : RP;
      let cP = cp[1],
        TP = cp[2],
        JP = cp[1],
        VP = cp[1];
      return {
        checks: yP,
        checkEvent: (...ww) => {
          ww[cp[0]] = cp[3];
          try {
            const Pw = Dw[MP];
            if (typeof Pw === cp[207] + cp[208] && !(ww[cp[1]] instanceof Pw) && !(cp[1], ku[cp[239]])(ww[cp[1]])) return mP = FF[cp[221]].NotEvent, cp[1];
            if (ww[cp[1]].isTrusted === cp[4]) return cp[1];
            let Uw = cp[1];
            for (const Fw in ww[cp[1]]) Uw++;
            return Uw < cp[43] ? (mP = FF[cp[221]]["FewPropertie" + cp[100]], cp[1]) : BP()
          } catch {}
          return cp[1]
        },
        checkPadCall: () => {
          try {
            return BP()
          } catch {
            return cp[1]
          }
        },
        usedProp: OP,
        watchHeld: (...ww) => {
          Vp(ww[cp[0]] = cp[2], ww[cp[12]] = cp[9]);
          const Pw = dw((() => {
              ww[cp[12]] = ww[cp[3]]()
            })),
            Uw = ww[cp[1]] in CP ? CP[ww[cp[1]]] : CP[ww[cp[1]]] = vP++;
          GP[Uw] = [ww[cp[1]], () => !Pw || ww[cp[3]]() !== ww[cp[12]]]
        },
        yt: (...ww) => {
          ww[cp[0]] = cp[1];
          const Pw = Ow();
          return ((...ww) => {
            if (Vp(ww[cp[0]] = cp[3], ww[cp[3]] = cp[9], ww[cp[2]] = cp[9]), Uw !== cp[14]) {
              const Pw = lw(Uw.pp),
                Fw = "v3" === Pw ? cp[5] : "v5" === Pw ? cp[8] : "v6" === Pw ? cp[10] : cp[2];
              Fw !== cp[2] && (TP = Fw);
              const Dw = lw(Uw["inbuil" + cp[244] + cp[245]]);
              typeof Dw === cp[231] && Dw >= cp[1] && Dw <= cp[122] && (Dw | cp[1]) === Dw && (JP = Dw), Vp(ww[cp[3]] = lw(Uw.reflectApplyHit), ww[cp[2]] = lw(Uw.definerHit))
            }
            const Pw = ww[cp[1]] ? cp[59] : "11" === ww[cp[2]] ? cp[122] : "13" === ww[cp[2]] ? cp[110] : ww[cp[3]] !== cp[9] && ww[cp[3]] !== cp[14] ? cp[2] : "10" === ww[cp[2]] ? cp[43] : "12" === ww[cp[2]] ? cp[47] : cp[1];
            Pw !== cp[1] && (VP = Pw)
          })(Pw), cP++ % 10 === cp[1] && (qP(), kp((() => !ip(Dw[uw][cp[232]][cp[232]](), Kw))) && (RP = RP === FF[cp[221]][cp[242]] ? FF[cp[221]][cp[242]] : FF[cp[221]].Fr), kp((() => !ip(Dw[uw][cp[232]](), Kw))) && (RP = FF[cp[221]][cp[242]])), {
            flags: Pw ? FF[cp[27]].Butto : cp[1],
            values: [
              [FF[cp[243]].PhysicsVersion, TP],
              [FF[cp[243]]["Inbuil" + cp[244] + cp[245]], JP],
              [FF[cp[243]]["AltCom" + cp[246]], VP],
              [FF[cp[243]]["ProbeUsedPro" + cp[75]], OP()]
            ]
          }
        }
      }
    };
    const rp = "[bloxd-wasm-client]";
    (0, IU.n)(mj.H);
    const Ip = "bloxdWasmDownloadFailed",
      Xp = gF.d,
      Np = "boot",
      bp = "playSources",
      wo = "wasmBuild",
      Po = "bloxd-wasm-playable-legacy",
      Uo = 1048576,
      Fo = 8 * Uo,
      Do = 1006,
      uo = 1e3,
      jo = "You lost connection to the server.",
      po = "general:lostConnection",
      oo = 1048576,
      Lo = 5e3,
      Ko = 100,
      to = [2e3, 1e4, 3e4],
      eo = 3e4,
      Qo = 1500;
    let ho = null,
      Eo = null,
      Zo = !1,
      go = !1,
      Wo = !1,
      no = null,
      so = null,
      ao = null,
      Ao = null,
      Ho = null,
      qo = null,
      Mo = null;
    const mo = new class {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ww, this.soundOn = Pw, this.now = Uw, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ww) {
        var Pw;
        this.stopped || (null === (Pw = this.player) || void 0 === Pw || Pw.preload(ww))
      }
      endSession() {
        var ww, Pw;
        null === (ww = this.player) || void 0 === ww || ww.liftMuffle(), null === (Pw = this.player) || void 0 === Pw || Pw.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ww;
        null === (ww = this.player) || void 0 === ww || ww.freeSoundsAfterGame()
      }
      load(ww) {
        if (null !== this.player || this.stopped) return;
        this.player = ww, ww.setMaster(this.master, this.soundOn);
        const Pw = this.now(),
          Uw = this.local;
        this.local = [];
        for (const Dw of Uw)
          if (!(Dw.stopped || !Dw.loop && Pw - Dw.at >= 300)) try {
            this.start(Dw, ww, Pw)
          } catch (Fw) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Fw)
          }
      }
      start(ww, Pw, Uw) {
        const {
          name: Fw,
          pos: Dw,
          ear: uw,
          maxHearDist: jw,
          refDistance: pw,
          loop: ow,
          fade: Lw
        } = ww, Kw = Pw.playGame(Fw, bU(ww, Uw), Dw, uw, jw, pw, ow);
        if (ww.sound = Kw, 1 !== ww.rate && Kw.rate(ww.rate), null !== ww.panner && Kw.setPannerAttr(ww.panner), null !== ww.moved && Kw.setPosition(ww.moved), null !== ww.muffle && Kw.setMuffle(ww.muffle), null !== Lw && Uw - Lw.at < Lw.ms) {
          const Pw = NU(this.master);
          Pw > 0 ? Kw.fade(0, ww.volume * Pw, Lw.at + Lw.ms - Uw) : Kw.setRelativeVolume(ww.volume)
        }
      }
      onAudioEvent(ww, Pw, Uw, Fw) {
        var Dw, uw;
        return null === (Dw = null === (uw = this.player) || void 0 === uw ? void 0 : uw.onAudioEvent(ww, Pw, Uw, Fw)) || void 0 === Dw || Dw
      }
      applyListener(ww) {
        var Pw;
        null === (Pw = this.player) || void 0 === Pw || Pw.applyListener(ww)
      }
      playGame(ww, Pw, Uw, Fw, Dw, uw, jw) {
        if (this.stopped) return XU.c;
        if (this.player) return this.player.playGame(ww, Pw, Uw, Fw, Dw, uw, jw);
        const pw = this.now();
        this.local = this.local.filter((ww => !ww.stopped && (ww.loop || pw - ww.at < 300)));
        const ow = {
          name: ww,
          volume: NU(Pw),
          fade: null,
          pos: Uw && [Uw[0], Uw[1], Uw[2]],
          ear: Fw && [Fw[0], Fw[1], Fw[2]],
          maxHearDist: Dw,
          refDistance: uw,
          loop: jw,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: pw,
          stopped: !1,
          sound: null
        };
        this.local.push(ow);
        const Lw = {
          stop: () => {
            var ww;
            return ow.stopped = !0, null === (ww = ow.sound) || void 0 === ww || ww.stop(), Lw
          },
          fade: (ww, Pw, Uw) => {
            if (ow.sound) return ow.sound.fade(ww, Pw, Uw), Lw;
            const Fw = NU(this.master),
              Dw = NU(Fw > 0 ? Pw / Fw : Pw > 0 ? ow.volume : 0),
              uw = this.now(),
              jw = bU(ow, uw);
            return ow.volume = Dw, ow.fade = Uw > 0 && jw !== Dw ? {
              from: jw,
              at: uw,
              ms: Uw
            } : null, Lw
          },
          rate: ww => (ow.sound ? ow.sound.rate(ww) : ow.rate = ww, Lw),
          getVolume: () => ow.sound ? ow.sound.getVolume() : ow.volume * NU(this.master),
          getRelativeVolume: () => ow.sound ? ow.sound.getRelativeVolume() : ow.volume,
          setRelativeVolume: ww => (ow.sound ? ow.sound.setRelativeVolume(ww) : (ow.volume = NU(ww), ow.fade = null), Lw),
          setPannerAttr: ww => (ow.sound ? ow.sound.setPannerAttr(ww) : ow.panner = {
            ...ww
          }, Lw),
          setPosition: ww => (ow.sound ? ow.sound.setPosition(ww) : ow.moved = [ww[0], ww[1], ww[2]], Lw),
          setMuffle: ww => (ow.sound ? ow.sound.setMuffle(ww) : ow.muffle = ww, Lw)
        };
        return Lw
      }
      setMaster(ww, Pw) {
        var Uw;
        this.master = ww, this.soundOn = Pw, null === (Uw = this.player) || void 0 === Uw || Uw.setMaster(ww, Pw)
      }
      stop() {
        var ww;
        this.stopped = !0, null === (ww = this.player) || void 0 === ww || ww.stopAll();
        for (const Pw of this.local) Pw.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, hU.b)(), !0);
    let fo = {
        wasm: "unknown",
        client: String(CP.d)
      },
      Bo = null,
      zo = !1,
      Yo = () => {};

    function So() {
      return new Promise((ww => {
        Yo = Pw => {
          zo = !0, ww(Pw)
        }
      }))
    }
    let io = So(),
      ko = () => {};
    const xo = new Promise((ww => {
      ko = ww
    }));
    let Go, vo = null,
      Co = null,
      yo = null,
      Ro = null;
    const Oo = function(ww) {
      let {
        load: Pw,
        coreReady: Uw,
        prestartWorldgen: Fw,
        markLoaded: Dw
      } = ww;
      const uw = new Set,
        jw = function(ww, Uw) {
          let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Pw(ww).then((() => {
            Fw() && Dw({
              atMs: performance.now(),
              by: Uw
            })
          }))
        };
      return {
        ahead: (ww, Pw) => {
          const Dw = jw(ww, "ahead", Pw);
          uw.add(Dw), Dw.catch((() => {})).finally((() => {
            uw.delete(Dw)
          })), Uw().then((Uw => {
            null !== Uw && Pw() && Fw(ww)
          }))
        },
        forJoin: ww => {
          const Pw = jw(ww, "join");
          return 0 === uw.size ? Pw : Pw.catch((() => jw(ww, "join")))
        }
      }
    }({
      load: ww => (0, wP.s)(mo, ww),
      coreReady: () => io,
      prestartWorldgen: co,
      markLoaded: Ew.t
    });

    function co(ww) {
      var Pw;
      (function(ww) {
        const Pw = (0, eF.Wb)(ww);
        return "greenville" === Pw ? !(0, eF.Tb)(ww) : "classic" !== Pw ? ap.has(Pw) : !(0, yP.j)(ww) && !Ap.has((0, eF.Tb)(ww))
      })(ww) && (null === (Pw = yo) || void 0 === Pw || Pw.prestart())
    }
    let To = null,
      Jo = null,
      Vo = null,
      ro = null,
      Io = null,
      Xo = null,
      No = null,
      bo = null,
      wL = null,
      PL = null,
      UL = null,
      FL = null,
      DL = null,
      uL = null,
      jL = null,
      pL = !1,
      oL = null,
      LL = null;
    async function KL() {
      const ww = LL;
      if (null !== ww) try {
        var Pw, Uw;
        await ww.ensure(null !== (Pw = null === (Uw = oL) || void 0 === Uw ? void 0 : Uw.joinedGlLook()) && void 0 !== Pw ? Pw : "classic")
      } catch (Fw) {
        throw new wP.e(Fw)
      }
    }
    const tL = new Set,
      eL = new Set;

    function QL(ww) {
      if (!tL.has(ww)) {
        tL.add(ww);
        for (const Uw of eL) try {
          Uw(ww)
        } catch (Pw) {
          console.error(`${rp} a startup listener threw`, Pw)
        }
      }
    }

    function hL(ww) {
      pL = !0, ww.isStopped || QL("texturesIn")
    }
    let EL = 1,
      ZL = -1 / 0;
    const gL = 1 << 25;
    let WL = -1 / 0,
      nL = -1 / 0,
      sL = !1,
      aL = null,
      AL = !1,
      lL = !1,
      dL = 0,
      HL = 0,
      qL = null,
      ML = !1;
    const mL = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let fL = 0,
      BL = 0,
      zL = null,
      YL = null,
      SL = null,
      iL = null;
    const kL = new WeakMap;
    let xL = null,
      GL = null,
      vL = !1,
      CL = null,
      yL = null,
      RL = null,
      OL = null,
      cL = null,
      TL = null,
      JL = 0;
    const VL = new Set;
    let rL = 0,
      IL = 0,
      XL = 0,
      NL = null,
      bL = null,
      wK = null,
      PK = null,
      UK = -1 / 0,
      FK = -1 / 0,
      DK = null;
    const uK = new Set;
    let jK = !1,
      pK = null;
    const oK = new Map,
      LK = new Set;
    let KK = !1,
      tK = null;
    const eK = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let QK = null,
      hK = !1,
      EK = ww => (ww[0] !== Nj.d.Board && ww[0] !== Nj.d.Leaderboard || (hK = !0), [0, 0]),
      ZK = () => {},
      gK = () => {},
      WK = null,
      nK = null;
    const sK = new class {
      constructor(ww) {
        this.reached = ww, this.next = 1
      }
      observe(ww) {
        if (!(ww < this.next)) {
          for (; this.next <= ww;) this.next *= 2;
          this.reached(ww)
        }
      }
    }((ww => {
      console.warn(`${rp} chunk cancels from the server this session: ${ww}`)
    }));
    let aK = 1,
      AK = null,
      lK = null,
      dK = null,
      HK = null,
      qK = null,
      MK = null,
      mK = null,
      fK = null,
      BK = null,
      zK = !1,
      YK = !1,
      SK = 0;
    const iK = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(ww, Pw) {
        let {
          activated: Uw,
          joining: Fw,
          joined: Dw
        } = Pw;
        if (null !== Uw && Uw !== this.join && (this.join = Uw, this.marked = 0), null === this.join || (null === Fw ? !Dw : Fw !== this.join)) return 0;
        const uw = ww & LD & ~this.marked;
        return this.marked |= uw, uw
      }
    };
    let kK = null,
      xK = !1,
      GK = null,
      vK = null;
    const CK = new pD.e(new aF.b),
      yK = new oD.b(new aF.b, {
        request: ww => requestAnimationFrame(ww),
        cancel: ww => {
          cancelAnimationFrame(ww)
        }
      }, (() => {
        OK && (document.removeEventListener("visibilitychange", tQ), window.removeEventListener("pagehide", eQ))
      }));
    let RK = !1,
      OK = !1,
      cK = "",
      TK = null;
    const JK = new class {
      constructor(ww) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ww
      }
      get watching() {
        return null !== this.game
      }
      joined(ww) {
        this.firstSeen ? ww !== this.game && (this.game = null) : null !== ww && (this.firstSeen = !0, this.game = ww)
      }
      frame(ww, Pw) {
        const Uw = this.game;
        return null === Uw ? null : ww === Uw ? (this.game = null, null) : function(ww) {
          const Pw = DF.X.PlayerBound | DF._.PlayerChunk;
          return (ww & Pw) === Pw
        }(Pw) ? (this.game = null, Uw) : null
      }
    }(KD.k);
    let VK = null,
      rK = !1,
      IK = !1;
    const XK = new class {
        constructor(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU.l;
          this.Kt = ww, this.hidden = Pw, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(ww) {
          this.end(), this.countdown = new RU.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ww()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ww;
          null === (ww = this.countdown) || void 0 === ww || ww.stop(), this.countdown = null, this.show(null)
        }
        restoring(ww) {
          this.restoringShown = ww, this.show(this.stuck)
        }
        show(ww) {
          this.stuck = ww;
          const Pw = this.restoringShown ? null : ww;
          Pw !== this.published && (this.published = Pw, this.Kt(Pw))
        }
      }((ww => {
        ow.l.Kt(Ew.g, ww)
      })),
      NK = new class {
        constructor(ww) {
          this.Kt = ww, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(ww, Pw) {
          this.watched.has(ww) || (this.watched.add(ww), ww.addEventListener("webglcontextlost", (() => {
            Pw() && this.deviceLost()
          })), ww.addEventListener("webglcontextrestored", (() => {
            Pw() && (this.lossPending = !1)
          })))
        }
        frame(ww, Pw, Uw) {
          (0, aU.e)(ww) && (this.lossPending = !1);
          const Fw = Uw - this.lastFrameMs;
          this.lastFrameMs = Uw, this.lossPending && Pw && (0, aU.k)(ww) ? (null === this.undrawnSinceMs || Fw > 1e3) && (this.undrawnSinceMs = Uw) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Uw - this.undrawnSinceMs >= 2e3)
        }
        hold(ww) {
          this.held = ww, this.show(ww || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(ww) {
          ww !== this.shown && (this.shown = ww, this.Kt(ww))
        }
      }((ww => {
        ow.l.Kt(Ew.r, ww), XK.restoring(ww)
      })),
      bK = new class {
        constructor(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Wt = ww, this.now = Pw, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ww, Pw) {
          this.watched.has(ww) || (this.watched.add(ww), ww.addEventListener("webglcontextlost", (() => {
            Pw() && this.contextLost()
          })), ww.addEventListener("webglcontextrestored", (() => {
            Pw() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ww, Pw) {
          (0, aU.k)(ww) && Pw && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ww) {
          const Pw = this.lastRestore;
          return null !== Pw && ww - Pw.atMs < 3e4 ? Pw : null
        }
        contextRestored() {
          const ww = this.take();
          if (null === ww) this.lastRestore = null;
          else {
            var Pw, Uw;
            const Fw = this.unheldRestore(ww.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.firstLostAtMs) && void 0 !== Pw ? Pw : ww.lostAtMs,
              asked: null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.asked) && void 0 !== Uw && Uw || ww.asked
            };
            const Dw = ww.asked ? "restore_context" : "natural";
            this.Wt(`webgl_restored_${Dw}_${ww.delay}`, `WebGL2 context restored (${Dw}, wasm)`)
          }
        }
        gaveUp() {
          const ww = this.take();
          if (null !== ww) {
            var Pw;
            const Uw = this.unheldRestore(ww.lostAtMs),
              Fw = null === Uw ? ww.delay : (0, lU.k)(this.now() - Uw.firstLostAtMs),
              Dw = ww.asked || null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.asked) && void 0 !== Pw && Pw ? "restore_tried" : "restore_untried";
            this.Wt(`webgl_rejoin_${Dw}_${Fw}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ww = this.lostAtMs;
          return null === ww ? null : (this.lostAtMs = null, {
            lostAtMs: ww,
            delay: (0, lU.k)(this.now() - ww),
            asked: this.asked
          })
        }
      }(cF.reportRenderRecovery),
      wt = new class {
        constructor(ww) {
          var Pw, Uw, Fw, Dw;
          this.deps = ww, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Pw = ww.storage) && void 0 !== Pw ? Pw : Tw.k, this.now = null !== (Uw = ww.now) && void 0 !== Uw ? Uw : performance.now.bind(performance), this.wallNow = null !== (Fw = ww.wallNow) && void 0 !== Fw ? Fw : Date.now, this.setTimer = null !== (Dw = ww.setTimer) && void 0 !== Dw ? Dw : (ww, Pw) => {
            setTimeout(ww, Pw)
          }
        }
        watch(ww, Pw) {
          this.watched.has(ww) || (this.watched.add(ww), ww.addEventListener("webglcontextlost", (() => {
            Pw() && this.lost()
          })), ww.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ww = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ww, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ww, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ww = this.now(),
            Pw = ++this.generation;
          this.setTimer((() => {
            Pw === this.generation && this.end("restored", ww)
          }), 3e4)
        }
        reload(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Pw ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ww();
          this.heldReload = ww, this.deps.hold(!0);
          const Uw = ++this.generation,
            Fw = () => this.lastLostAtMs + gU.e + 5e3,
            Dw = () => {
              this.setTimer(uw, Math.max(0, Math.min(5e3, Fw() - this.now())))
            },
            uw = () => {
              Uw === this.generation && (this.deps.probe() ? this.release("cleared_reload", ww) : this.now() >= Fw() ? this.release("gave_up", ww) : Dw())
            };
          Dw()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Pw = (0, mU.f)(this.storage);
          null !== Pw && this.writeMarker(ww ? {
            lostAt: Pw.lostAt
          } : {
            ...Pw,
            leftAt: this.wallNow()
          })
        }
        release(ww, Pw) {
          this.end(ww), Pw()
        }
        end(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Uw = this.firstLostAtMs;
          if (this.clear(), null !== Uw) {
            const {
              code: Fw,
              message: Dw
            } = (0, mU.j)(ww, Pw - Uw);
            this.deps.Wt(Fw, Dw)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(mU.b)
        }
        writeMarker(ww) {
          this.storage.setItem(mU.b, ww)
        }
      }({
        Wt: cF.reportRenderRecovery,
        probe: () => fU("rust_webgl1" === (0, mj.H)()),
        hold: ww => {
          NK.hold(ww)
        }
      });
    let Pt = !1,
      Ut = !0,
      Ft = null,
      Dt = null,
      ut = 0,
      jt = !1,
      pt = !1,
      ot = null,
      Lt = null,
      Kt = null,
      tt = !1,
      et = null,
      Qt = 0;

    function ht() {
      if (null === AK) return null;
      const {
        canvas: ww,
        element: Pw,
        backend: Uw
      } = AK, Fw = {
        canvas: Pw,
        renderer: rU.c[Uw]
      };
      return ww === Pw ? Fw : {
        ...Fw,
        contextEvents: ww,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ww
      }
    }

    function Et() {
      return ao ??= Promise.all([Uw.e(211), Uw.e(110), Uw.e(292), Uw.e(125), Uw.e(310), Uw.e(290), Uw.e(190), Uw.e(130), Uw.e(291), Uw.e(115), Uw.e(61), Uw.e(189), Uw.e(313), Uw.e(87)]).then((() => Uw(55349))).then((ww => (so = ww, Object.assign(globalThis, {
        bloxdPreviewPage: ww.pagePreviews()
      }), ww)), (ww => {
        throw ao = null, ww
      })), ao
    }

    function Zt() {
      return no ??= Uw.e(85).then((() => Uw(56385))).catch((ww => {
        throw no = null, new wP.e(ww)
      })), no
    }
    class gt {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ww) {
        return null !== this.host ? ww(this.host) : Et().then((Pw => (this.host ??= new Pw.WasmPreviewHost(Pw.pagePreviews()), ww(this.host))))
      }
      openMob(ww) {
        return this.open((Pw => Pw.openMob(ww)))
      }
      openPet(ww) {
        return this.open((Pw => Pw.openPet(ww)))
      }
      openMobLineup(ww) {
        return this.open((Pw => Pw.openMobLineup(ww)))
      }
      openCharacter(ww, Pw) {
        return this.open((Uw => Uw.openCharacter(ww, Pw)))
      }
    }

    function Wt() {
      Wo || (Wo = !0, gj.f.setHost(new gt), (0, rF.m)(), tj.g.setFollower(Se), Object.assign(globalThis, {
        bloxdPreviews: gj.f
      }))
    }

    function nt() {
      Et().then((ww => {
        ww.pagePreviews().prefetch()
      }), (() => {}))
    }

    function st() {
      let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (go) return;
      go = !0, Pt = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ut = !Pt, console.info(`${rp} starting`), Pt && !(0, AF.c)(window.location.pathname) || LQ(), Zo || (Zo = !0, (0, Ew.mb)(new TU(Jt, Pe, ht)), (0, Qw.r)(new JU), (0, Ew.kb)(new VU((() => performance.now() - ZL))), (0, Ew.cb)()), Pt && ow.l.subscribe("appManagerUpdated|gameState", Tt), Wt(), (0, cF.setCrashScreen)(mQ), (0, wj.h)(), (0, QU.p)();
      let Pw = null;
      try {
        Pw = Op("mqe38zwt8n", (() => {
          var ww, Pw;
          return null !== (ww = null === (Pw = vo) || void 0 === Pw ? void 0 : Pw.ws) && void 0 !== ww ? ww : null
        }), ww, "mrkjzhftyv")
      } catch (Fw) {
        console.error(`${rp} probes`, Fw)
      }
      const Uw = function() {
        const ww = (0, Yu.p)(),
          Pw = (0, Yu.h)();
        let Uw = !1;
        return Fw => {
          ww && !Uw && (Uw = !0, (0, cF.reportStaleBuildReload)(ww, Pw, Fw))
        }
      }();
      ke(), Pt || function() {
        const ww = function(ww) {
          var Pw;
          const Uw = new URLSearchParams(ww),
            Fw = Uw.get("game");
          return Fw ? {
            game: Fw,
            lobby: null !== (Pw = Uw.get("lobby")) && void 0 !== Pw ? Pw : null
          } : null
        }(window.location.search);
        if (ww) return (0, yP.j)(ww.game) && ke().request(), void Ht(ww.game, ww.lobby);
        const Pw = new URLSearchParams(window.location.search).get("ws");
        if (!Pw) return;
        io.then((ww => {
          ww && async function(ww, Pw) {
            try {
              await (0, wP.m)(ww), CL = je(new WebSocket(Pw)), null !== CL && ej.c.setGame(null), lt()
            } catch (Fw) {
              console.error(`${rp} ?ws=${Pw} did not attach`, Fw)
            }
          }(ww, Pw)
        }))
      }(), ot = Pw, At(Pw, Uw)
    }

    function At(ww, Pw) {
      (async function(ww) {
        var Pw, Fw, Dw, uw, jw, pw;
        Qt > 0 && (fw = Qt, Bw = performance.now(), lw = null, dw = null, qw = "previews", Mw = null, mw = !1, (0, cF.setCrashCoreRecycles)(Qt));
        if ("undefined" === typeof WebAssembly) return ae("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Lw = (0, mj.W)();
        let Kw = await (0, mj.O)();
        if (le(Kw) && (0, bP.i)(de, Date.now(), bP.e)) {
          const ww = He(Kw, Lw),
            Pw = await async function(ww) {
              let {
                decline: Pw,
                detail: Uw,
                details: Fw
              } = ww;
              console.warn(`${rp} ${Uw}: waiting for a WebGL context`);
              const Dw = performance.now(),
                uw = await Yj({
                  sleep: (ww, Pw) => (0, KU.d)(ww, Pw).catch((() => {})),
                  repick: async () => {
                    const ww = await (0, mj._)();
                    return le(ww) ? null : {
                      LQ: ww
                    }
                  },
                  showScreen: ww => {
                    const Uw = (0, SP.h)("blockedAfterLoss" === Pw ? "graphicsLost" : "noContext");
                    return GP({
                      ...Uw,
                      cancel: Pt ? Uw.cancel : null
                    }, ww)
                  }
                }),
                jw = String(Math.round(performance.now() - Dw));
              if (null === uw.picked) {
                const ww = uw.gaveUp ? "waited" : "left";
                return (0, cF.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: uw.tries,
                  detail: `${Uw}; ${ww}`,
                  details: {
                    ...Fw,
                    waitedMs: jw
                  }
                }), uw.gaveUp ? {
                  gaveUp: !0
                } : ((0, aP.d)("/"), null)
              }
              const {
                LQ: pw
              } = uw.picked;
              if (!(0, gF.x)(pw)) {
                var ow;
                const ww = null !== (ow = null === pw || void 0 === pw ? void 0 : pw.backend) && void 0 !== ow ? ow : "none";
                (0, cF.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: uw.tries,
                  detail: Uw,
                  details: {
                    ...Fw,
                    backend: ww,
                    waitedMs: jw
                  }
                }), null !== pw && (0, mj.U)(pw.backend)
              }
              return uw.picked
            }(ww);
          if (null === Pw) return null;
          if ("gaveUp" in Pw) return (0, cF.setCrashBackend)("unsupported"), ae("browser", ww.decline, ww.detail, {
            ...ww.details,
            afterWait: "true"
          }), null;
          Kw = Pw.LQ
        }
        const tw = await async function(ww, Pw) {
          const Uw = (0, gF.x)(ww) ? He(ww, Pw) : null;
          if (null === Uw || void 0 === Uw || !Uw.retries) return ww;
          console.warn(`${rp} ${Uw.detail}: picking again in ${Ae} ms`), await new Promise((ww => {
            setTimeout(ww, Ae)
          }));
          const Fw = await (0, mj._)();
          if (!(0, gF.x)(Fw)) {
            var Dw;
            (0, cF.reportNoBackendRetry)("reprobed", Uw.decline, Uw.detail, {
              ...Uw.details,
              backend: null !== (Dw = null === Fw || void 0 === Fw ? void 0 : Fw.backend) && void 0 !== Dw ? Dw : "none"
            }), null !== Fw && (0, mj.U)(Fw.backend)
          }
          return Fw
        }(Kw, Lw);
        if ((0, cF.setCrashBackend)((0, gF.x)(tw) ? "unsupported" : null !== (Pw = null === tw || void 0 === tw ? void 0 : tw.backend) && void 0 !== Pw ? Pw : "none"), (0, gF.x)(tw)) return function(ww) {
          let {
            decline: Pw,
            detail: Uw,
            details: Fw,
            retries: Dw
          } = ww;
          if (Dw && (0, NP.k)()) return (0, cF.reportNoBackendRetry)("reload", Pw, Uw, Fw), void me(`${Uw}, again after ${Ae} ms`);
          ae("browser", Pw, Uw, Dw ? {
            ...Fw,
            afterReload: String(NP.w)
          } : Fw)
        }(He(tw, Lw)), null;
        if ((0, kD.l)("render")) try {
          const {
            startRenderDebug: ww
          } = await Promise.all([Uw.e(110), Uw.e(69)]).then((() => Uw(7568)));
          ww(tw)
        } catch (RP) {
          console.warn("The render debug topic didn't load", RP)
        }
        if ((0, kD.l)("renderlite")) try {
          const {
            startRenderLite: ww
          } = await Promise.all([Uw.e(349), Uw.e(70)]).then((() => Uw(56401)));
          HK = ww(tw)
        } catch (RP) {
          console.warn("The renderlite debug topic didn't load", RP)
        }
        if ((0, kD.l)("stall")) try {
          const {
            startStallDebug: ww
          } = await Uw.e(79).then((() => Uw(56406)));
          qK = ww()
        } catch (RP) {
          console.warn("The stall debug topic didn't load", RP)
        }
        if ((0, kD.l)("spawn")) try {
          const {
            SpawnDebug: ww
          } = await Uw.e(78).then((() => Uw(56409)));
          MK = new ww({
            position: ww => {
              const Pw = (0, wP.k)();
              return !(null === Pw || void 0 === Pw || !Pw.isCoreRunning) && Pw.api.readPosition(Pw.api.localId, ww)
            },
            chunkLoaded: (ww, Pw, Uw) => {
              var Fw, Dw;
              return null !== (Fw = null === (Dw = (0, wP.k)()) || void 0 === Dw ? void 0 : Dw.chunks.isLoaded(ww, Pw, Uw)) && void 0 !== Fw && Fw
            }
          })
        } catch (RP) {
          console.warn("The spawn debug topic didn't load", RP)
        }
        if ((0, kD.l)("playercount")) try {
          const {
            startPlayerCountDebug: ww
          } = await Promise.all([Uw.e(350), Uw.e(67)]).then((() => Uw(56411)));
          ww()
        } catch (RP) {
          console.warn("The playercount debug topic didn't load", RP)
        }
        if ((0, kD.l)("renderprobe")) try {
          const {
            startRenderProbe: ww
          } = await Uw.e(71).then((() => Uw(56416)));
          ww(tw)
        } catch (RP) {
          console.warn("The renderprobe debug topic didn't load", RP)
        }
        if ("webgl" === (null === tw || void 0 === tw ? void 0 : tw.backend) && Pt && "address" !== NP.m.reason) {
          const ww = (0, fu.e)(tw);
          null !== ww && (0, wU.e)(ww)
        }
        const Qw = null !== (Fw = null === tw || void 0 === tw ? void 0 : tw.backend) && void 0 !== Fw ? Fw : null;
        eK.adapter = null !== (Dw = null === tw || void 0 === tw ? void 0 : tw.adapter) && void 0 !== Dw ? Dw : null, eK.boundAtMs = null, eK.indirectHangs = null, eK.restoresSkipped = null;
        const hw = !(0, gF.wb)();
        null === tw || (0, gF.K)(tw.reason) || console.info(`${rp} drawing with ${tw.backend}: ${tw.reason}`);
        const Zw = (0, mj.G)();
        Yw("previews"), ko(!0), (0, wP.w)((ww => {
          try {
            null !== Qw && (WK = ww.startSkyFeed, ze(), function(ww) {
              var Pw, Uw;
              EK = ww.rasterText, RL = ww.setTextLocalPlayer, ww.setTextLocalPlayer(null !== (Pw = null === (Uw = yL) || void 0 === Uw ? void 0 : Uw.info.playerDbId) && void 0 !== Pw ? Pw : null), ZK = ww.drainTextRerasters, gK = ww.loadTextIcons, ww.warmText((() => zK)), ww.textChanged(hK), zK && setTimeout(gK, 0)
            }(ww), nK = ww.startShellAnalytics, Re())
          } finally {
            pt || (mK = ww.followMenuPrefs({
              setSoundPrefs: Fe,
              setEnvPrefs: De,
              setUiPrefs: Ue,
              setLookPrefs: ue
            }), fK = ww.watchTouchWalkKeys(wP.k))
          }
        })), (0, wP.o)(mo).catch((ww => {
          console.warn(`${rp} the game code did not load: a join asks again`, ww)
        }));
        const gw = (0, mj.q)(tw);
        gw.catch((() => {}));
        const Ww = "webgl" === Qw ? (0, Tj.g)() : null;
        null !== Ww && (0, Tj.b)(Ww).catch((ww => {
          console.warn(`${rp} WebGL2's ${Ww} look did not download: a join asks again`, ww)
        }));
        let nw, sw;
        const aw = (0, FD.b)();
        "loading" === (0, OP.v)() && (iw(), Yw("load"));
        try {
          const ww = null === Qw ? null : await (await Et()).pagePreviews().beginSession();
          nw = function(ww) {
              const Pw = null !== ww && void 0 !== ww ? ww : document.createElement("canvas");
              Pw.id = "wasm-game-canvas", (0, Cj.q)();
              const Uw = (0, cU.e)(),
                Fw = (0, cU.h)(Uw);
              Pw.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, vj.f)(Pw, Fw), (0, cU.b)(Pw, Uw), Pw.width = Fw.bufferWidth, Pw.height = Fw.bufferHeight;
              const Dw = document.createElement("div");
              return Dw.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Dw.append(Pw), Vt(Dw, Ut), Ft = Dw, document.body.append(Dw), Pw
            }(ww), sw = VD(nw, aw, "webgl" === Qw, null === ww && null === (0, mj.J)()), Dt = {
              surface: sw,
              backend: Qw
            }, bK.watch(sw, AQ), wt.watch(sw, AQ),
            function(ww) {
              if (SQ.has(ww)) return;
              SQ.add(ww), ww.addEventListener("webglcontextlost", (() => {
                var Pw;
                if (!YQ(ww)) return;
                const Uw = null !== iL && gQ(),
                  Fw = null === (Pw = window.bloxdRenderDebug) || void 0 === Pw ? void 0 : Pw.vaos;
                setTimeout((() => {
                  var ww, Pw, Dw, uw, jw;
                  null === (ww = HK) || void 0 === ww || ww.glContextLost(Uw, Fw, null !== (Pw = null !== (Dw = !1 === (null === (uw = Ao) || void 0 === uw ? void 0 : uw.isStopped) ? Ao.addDistanceInUse() : null) && void 0 !== Dw ? Dw : null === (jw = zQ()) || void 0 === jw ? void 0 : jw.horizontal) && void 0 !== Pw ? Pw : null)
                }), 0)
              }))
            }(sw);
          const Pw = sw;
          NK.watch(sw, (() => YQ(Pw)))
        } catch (cP) {
          return Gw("fetch"), await IQ({
            site: wo,
            error: cP
          }, (() => {
            (0, cF.showUnsupported)((0, SP.l)("fetch"), sp.g.fetch, `the previews did not load: ${String(cP)}`)
          })), null
        }
        let Aw;
        iw(), Yw("loading" === (0, OP.v)() ? "load" : "build");
        try {
          Aw = await gw
        } catch (cP) {
          return Gw("fetch"), await IQ({
            site: wo,
            error: cP
          }, (() => {
            (0, cF.showUnsupported)((0, SP.l)("fetch"), sp.g.fetch, `the ${null!==Qw&&void 0!==Qw?Qw:"client"} build did not load: ${String(cP)}`)
          })), null
        }
        const Hw = (0, mj.l)(),
          zw = !Hw && !0 !== Tw.k.getItem(Ip),
          kw = !Hw && "loading" === (0, OP.v)();
        Yw("load"), await (0, fj.c)(Aw, {
          reloadFailedDownload: zw
        }), kw && !(0, OP.N)() && await (0, fj.c)(Aw, {
          reloadFailedDownload: zw
        });
        let xw = !1,
          vw = !1;
        const Cw = (0, OP.p)();
        if (!(0, OP.N)() && ("compile" === Cw || "instantiate" === Cw) && (0, OP.H)()) {
          const ww = (0, OP.j)();
          console.warn(`${rp} the wasm client did not ${Cw} here (${ww}): loading it again`);
          const Pw = await async function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bj,
              Uw = !1,
              Fw = 0;
            for (const Dw of Pw) {
              if (!ww.retryable()) break;
              if (ww.outOfMemory() && (Uw = !0, "spent" === ww.stepDownMemory())) return {
                recovered: !1,
                tries: Fw,
                outOfMemory: Uw,
                spent: !0
              };
              if (await ww.sleep(Dw), Fw++, await ww.retry()) return {
                recovered: !0,
                tries: Fw,
                outOfMemory: Uw,
                spent: !1
              }
            }
            return Uw ||= ww.outOfMemory(), {
              recovered: !1,
              tries: Fw,
              outOfMemory: Uw,
              spent: !1
            }
          }({
            sleep: ww => (0, KU.d)(ww),
            outOfMemory: () => (0, jF.b)((0, OP.o)()),
            retryable: OP.H,
            stepDownMemory: () => "instantiate" !== (0, OP.p)() || !fe() || (0, CF.s)() ? "none" : "halve" === (0, CF.q)() ? "halved" : "spent",
            retry: fj.d
          });
          xw = Pw.outOfMemory, vw = Pw.spent;
          const {
            tries: Uw,
            recovered: Fw
          } = Pw, Dw = Fw ? ww : (0, OP.j)();
          (0, cF.reportLoadRecovery)({
            step: "load",
            stage: Cw,
            oom: xw,
            outcome: Fw ? "recovered" : "gaveUp",
            tries: Uw,
            detail: Dw
          })
        }
        lw ??= performance.now();
        const yw = fo;
        if (!(0, OP.N)()) {
          (0, OP.L)() && "compile" !== Cw && "instantiate" !== Cw && Tw.k.setItem(Ip, !0);
          const ww = (0, OP.p)();
          if (Gw("instantiate" === ww || null === ww ? `instantiate_${Sw((0,OP.o)())}` : ww), "call" === ww) MQ({
            site: sF.t,
            error: (0, OP.o)(),
            header: null
          }, yw);
          else {
            const Pw = null !== ww && void 0 !== ww ? ww : "instantiate",
              Uw = () => {
                (0, cF.showUnsupported)((0, SP.l)(Pw), sp.g[Pw], (0, OP.j)())
              },
              Fw = "compile" === Cw || "instantiate" === Cw ? Cw : ww;
            if ("compile" === Fw || "instantiate" === Fw) {
              const ww = xw || (0, jF.b)((0, OP.o)());
              if (Pt && (ww && fe() ? !vw && "spent" !== (0, CF.q)(Date.now(), !0) : (0, NP.k)())) {
                const Pw = (0, OP.j)();
                return (0, cF.reportLoadReload)((0, SP.l)(Fw), sp.g[Fw], Pw), me(`the wasm client ${ww?"ran out of memory to":"did not"} ${Fw} here (${Pw})`), null
              }(0, cF.showUnsupported)(ww ? "memory" : (0, SP.l)(Fw), sp.g[Fw], (0, OP.j)())
            } else if ("fetch" === Pw) {
              const ww = [Aw.url().href, IP.g.url().href];
              await IQ({
                site: wo,
                error: (0, OP.j)(),
                urls: ww
              }, (() => {
                Uw()
              }))
            } else Uw()
          }
          return null
        }
        0 === Qt && (0, TP.I)(Aw.url()) && (0, cF.reportUnstreamedCoreLoad)();
        const Ow = (0, OP.x)();
        let Jw, Vw = yw;
        Yw("core");
        try {
          Vw = {
            ...yw,
            wasm: Ow.qe()
          };
          const {
            Ce: ww
          } = Aw.bindings, Pw = ww.qJ();
          if (Pw !== FF.w) return Gw("core_other"), MQ({
            site: sF.c,
            error: `core ABI ${Pw}, page ABI ${FF.w}`,
            header: null
          }, Vw), null;
          const [Uw, Fw] = (0, FF.te)();
          Jw = new ww(Uw, Fw), Lt = Jw
        } catch (cP) {
          return Gw(`core_${Sw(cP)}`), MQ({
            site: sF.c,
            error: cP,
            header: null
          }, Vw), null
        }
        Gw("ok"), fo = Vw, Bo = Aw.bindings;
        const rw = new sF.e(Jw, OP.r, {
          onCrash: ww => {
            var Pw;
            null === (Pw = HK) || void 0 === Pw || Pw.crashed(ww),
              function(ww, Pw, Uw, Fw) {
                if ("webgpu" !== Pw || (0, mj.e)()) return !1;
                const Dw = function(ww) {
                  if (ww.site === sF.d && (0, gF.A)(ww.error)) return "frames_refused";
                  return ww.site === Xp && (0, gF.B)(ww.error) ? "start_failed" : null
                }(ww);
                if (null === Dw) return !1;
                if (null !== (0, gF.pb)(Dw, Fw, (0, nF.b)(ww.error))) return (0, cF.countRenderLost)(Dw, ww.error, eK), !1;
                return gU.N.reloaded(null, !1), (0, cF.reportRenderReload)("webgpu", "start_failed" === Dw ? 0 : 1, Uw, {
                  cause: Dw,
                  error: ww.error,
                  context: eK,
                  session: iQ(null),
                  hiddenRestores: qU.d.restored
                }), Ie(), !0
              }(ww, Qw, Vw, hw) || MQ(ww, Vw)
          },
          onNetEvent: Je,
          onReconnectGrace: We,
          onJoinPreloadEnded: ge,
          onCoreErrors: (ww, Pw) => {
            var Uw, Fw;
            let Dw, uw = 0;
            ww.some((ww => {
              let {
                code: Pw
              } = ww;
              return Pw === FF.H.RenderDeviceLost
            })) && ((0, mj.C)(), (0, WU.f)(), NK.deviceLost(), "webgpu" === Qw && ((0, nF.e)(QK), gU.N.lost(), uw = qU.d.lost(Bo) ? qU.d.restored : 0, Dw = uw > 0 ? `hiddenRestore${uw}` : void 0)), null === (Uw = HK) || void 0 === Uw || Uw.coreErrors(ww);
            const jw = () => {
              (0, cF.reportCoreErrors)(ww, Pw, Vw, ((ww, Pw) => {
                var Uw, Fw, Dw;
                return ww === FF.H.EnvUnknownSky ? (0, cF.unknownSkyWords)(PU.b.get("skyBox")) : ww === FF.H.RenderDeviceLost ? (0, cF.deviceLossWords)(Pw, eK.boundAtMs, performance.now(), uw) : (0, yU.C)(null === (Uw = QK) || void 0 === Uw ? void 0 : Uw.mJ(ww, Pw), null !== (Fw = null === (Dw = oL) || void 0 === Dw ? void 0 : Dw.implInJoinedGame()) && void 0 !== Fw ? Fw : null)
              }), Dw)
            };
            ww.some((ww => {
              let {
                code: Pw
              } = ww;
              return Pw === FF.H.EnvUnknownSky
            })) ? queueMicrotask(jw) : jw(), null === (Fw = oL) || void 0 === Fw || Fw.coreErrors(ww)
          },
          onRenderReload: (ww, Pw, Uw) => {
            ! function(ww, Pw, Uw, Fw, Dw, uw) {
              var jw;
              if ((0, mj.e)()) return;
              const pw = Pw === FF.Sc.WEBGPU,
                ow = Fw === FF.Sc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                Lw = Fw === FF.Sc.RESTORE_LOST,
                Kw = (0, nF.j)(QK),
                tw = pw && "lost" === ow && function(ww) {
                  let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, gU.o)((0, EU.i)()),
                    Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
                  return !("hidden" !== Pw || void 0 === ww || !(0, lU.r)(ww)) && (0, bP.i)(dU, Uw, HU)
                }(null === Kw || void 0 === Kw ? void 0 : Kw.message),
                Qw = pw && (0, gU.s)(eK.adapter, Uw, "lost" === ow, Lw && !tw);
              null === (jw = HK) || void 0 === jw || jw.reload(pw, Uw, ow, null === Kw || void 0 === Kw ? void 0 : Kw.message);
              const hw = pw && !tw ? (0, gF.pb)(ow, Dw, Kw) : null;
              if (null !== hw) {
                (0, cF.countRenderLost)(ow, Kw, eK);
                const Pw = void 0 === Kw ? "" : ` (${Kw.message})`;
                return void ww.crash(cF.RENDER_RELOAD_SITE, new Error(`${(0,cF.renderReloadMessage)("webgpu",ow,Uw)} and ${hw}${Pw}`))
              }
              const Ew = pw ? "webgpu" : "webgl1" === uw ? "webgl1" : "webgl";
              "lost" === ow && (0, mj.C)();
              if (!pw) {
                if (bK.gaveUp(), !(0, NP.k)()) {
                  (0, cF.countRenderLost)(ow, Kw, eK);
                  const Pw = void 0 === Kw ? "" : ` (${Kw.message})`;
                  return void ww.crash(cF.RENDER_RELOAD_SITE, new cF.GraphicsLostError(`${(0,cF.renderReloadMessage)(Ew,ow,Uw)} and ${NP.h}${Pw}`))
                }
                console.warn(`${rp} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, cF.reportRenderReload)(Ew, Uw, fo, {
                from: "game",
                cause: ow,
                restoreLost: Lw,
                adapterRemembered: Qw,
                error: Kw,
                context: eK,
                session: iQ(ww.sunShadowsHeld()),
                hiddenRestores: qU.d.restored,
                hiddenKillRetry: tw
              }), (0, mj.w)();
              const Zw = (0, ew.h)();
              let gw = !1;
              const Ww = () => {
                gw || (gw = !0, pw && "lost" !== ow ? Ie() : wt.reload(Ie, pw))
              };
              let nw = null;
              const sw = (0, ew.v)((() => {
                null !== nw && clearTimeout(nw), Zw ? setTimeout(Ww, re) : Ww()
              }));
              !gw && Zw && (nw = setTimeout((() => {
                sw(), Ww()
              }), Ve))
            }(rw, ww, Pw, Uw, hw, Qw)
          },
          onEnvEvent: ww => {
            var Pw;
            ww.kind === FF.U.SkyImages ? null === (Pw = FL) || void 0 === Pw || Pw.onEvent(ww.payload) : ww.kind === FF.U.EnvLighting && (DL = 1 === ww.payload[0])
          },
          onImages: ww => {
            var Pw;
            null === (Pw = uL) || void 0 === Pw || Pw.onEvent(ww)
          },
          onModelRequest: ww => {
            var Pw;
            null === (Pw = wL) || void 0 === Pw || Pw.request(ww)
          },
          onModelTaken: (ww, Pw) => {
            var Uw;
            null === (Uw = wL) || void 0 === Uw || Uw.taken(ww, Pw)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ww, Pw) {
                const Uw = Mo;
                if (null === Uw || ww.isStopped) return;
                Uw.restore((ww => {
                  (0, cF.reportTerrainTextureFailure)(ww, Pw)
                })).then((Pw => {
                  !1 !== Pw || ww.isStopped ? !0 === Pw && console.info(`${rp} terrain textures handed over again after the renderer lost them`) : console.warn(`${rp} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(rw, Vw)
            }))
          },
          onKeepAlive: ww => {
            const Pw = null === iL ? void 0 : kL.get(iL);
            void 0 !== Pw && Gu(Pw, ww)
          },
          onSends: () => {
            ! function(ww) {
              const Pw = performance.now();
              if (ww.forEachNetOut(sQ), ZQ(ww), (0, sF.G)(ww, {
                  worldgen: yo,
                  mesh: To
                }), null !== lK) try {
                lK.sendsWent(ww, Pw, performance.now())
              } catch (cP) {
                Te(cP)
              }
            }(rw)
          }
        }, "webgpu" === Qw);
        if (Ao = rw, null === (uw = OU.wasmNetReady) || void 0 === uw || uw.call(OU, (() => rw.isStopped ? 0 : rw.netKeptFrames)), null !== ww) {
          rw.setAntiCheatProbes(vp(OP.r, ww.checks)), ww.watchHeld(yp.CoreFrame, (() => rw.frame)), ww.watchHeld(yp.GlueFrame, (() => Jw.frame));
          const Pw = function(ww, Pw) {
            const Uw = new Cp(Pw);
            let Fw = !1;
            Uw.yt(ww.yt());
            const Dw = (0, ku.Y)((() => {
              Uw.yt(ww.yt())
            }), Rp);
            let uw = 6 * (0, ku.O)() | 0;
            const jw = () => {
              ++uw < 6 || (uw = 0, ww.checks.stackCheck() && (Fw = !0))
            };
            (0, zp.f)(jw);
            const pw = () => {
              const Pw = ww.checkPadCall();
              0 !== Pw && Uw.setFlags(Pw)
            };
            return (0, Bp.e)(pw), {
              onSend: jw,
              beforeFrame: () => {
                Fw && Uw.originStackHit() && (Fw = !1)
              },
              onEvent: Pw => {
                const Fw = ww.checkEvent(Pw);
                Uw.value(FF.j.ProbeUsedProp, ww.usedProp()), 0 !== Fw && Uw.setFlags(Fw)
              },
              stop: () => {
                (0, ku.Z)(Dw), (0, zp.c)(jw), (0, Bp.d)(pw)
              }
            }
          }(ww, ((ww, Pw, Uw) => {
            let Fw = !1;
            return yQ(rw, (() => {
              Fw = rw.rings.input.writeRecord(FF.qb.AntiCheat, ww, Pw, Uw, 0)
            })), Fw
          }));
          rw.isStopped ? Pw.stop() : No = Pw
        }
        ho = (ww, Pw, Uw) => rw.rings.cmd.writeCmd(ww, Pw, Uw), Eo = ww => rw.rings.cmd.growForCmd(ww), ML = !1, ze(), (0, wP.z)(rw, {
          core: Jw,
          memory: OP.r,
          staleOr: (ww, Pw, Uw, Fw) => IQ({
            site: ww,
            error: Pw
          }, Uw, Fw),
          reportReplayFault: (ww, Pw) => {
            (0, cF.reportReplayFault)(ww, Pw, fo)
          },
          reportCameraFault: ww => {
            (0, cF.reportCameraDirectorFault)(ww, fo)
          },
          audio: mo,
          options: PU.b,
          onNetEvent: Je,
          sessionInfo: ww => {
            var Pw;
            return (null === (Pw = yL) || void 0 === Pw ? void 0 : Pw.conn) === ww ? yL.info : null
          },
          onEventOverflow: Ot,
          replayShaderPack: ww => {
            var Pw;
            null === (Pw = oL) || void 0 === Pw || Pw.replay(ww)
          },
          hasPackModel: ww => {
            var Pw, Uw;
            return null !== (null !== (Pw = null === (Uw = Ye()) || void 0 === Uw ? void 0 : Uw.modelUrl(ww)) && void 0 !== Pw ? Pw : null)
          },
          connectionSuspended: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = cL) || void 0 === Pw ? void 0 : Pw.resume.isResuming()) && void 0 !== ww && ww
          },
          beforeWrite: () => (!AL && rw.rings.net.cursor > 0 && be(rw, !1, "all"), !rw.isStopped),
          beforeOp: () => (!AL && rw.netWrittenSinceFrame > 0 && be(rw, !1, "budget"), !rw.isStopped)
        }), (0, bw.A)({
          lockPointer: () => {
            if (!Pu(nw)) return !1;
            try {
              Promise.resolve(nw.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, YP.e)()
          },
          leaveGame: () => {
            Rt()
          },
          canvas: () => nw
        }), bo = (0, bw.s)((() => {
          var ww;
          const Pw = (0, wP.k)();
          null === (ww = (0, wP.u)()) || void 0 === ww || ww.followCursorAim(!0 === (null === Pw || void 0 === Pw ? void 0 : Pw.isSessionLive) ? Pw : null)
        })), zL && rw.setUiPrefs(zL);
        YL && rw.setEnvPrefs(YL);
        SL && rw.setLookPrefs(SL);
        const Iw = kj ? xj(kj.preventMovement) : null;
        Iw && we(Iw);
        const Xw = (0, CF.l)(),
          Nw = (0, CF.f)(rw, Xw);
        Io = Xw.basis, (0, DD.e)((0, IF.c)(null === Nw ? null : (0, vF.i)(Nw), (0, IF.e)())), ro = Nw;
        const PP = VP();
        let UP = 1 / 0,
          FP = !0,
          DP = Xw.shedFootprintBytes;
        const uP = new bu.b(PP, (() => Jw.KQ()), (ww => {
          rw.crash(sF.l, ww)
        }));
        Jo = uP, Vo = uP, (0, NF.k)(GQ), null !== Nw && uP.setCeiling(Math.min((0, bu.k)(Nw), UP, (0, CF.p)()));
        if (FP) {
          uP.setShed((ww => {
            const Pw = rw.shedMemory("joinReserve" !== ww && "gcPressure" !== ww);
            return null !== Pw && (null === ro || Pw < ro) && (ro = Pw, (0, DD.e)((0, IF.c)((0, vF.i)(Pw), (0, IF.e)()))), Pw
          }), ((ww, Pw, Uw) => {
            1 === Pw ? (0, cF.reportMemoryShed)(ww, Uw, fo) : console.warn(`${rp} wasm memory: shed again (${ww}): shed ${Pw}`, Uw.wasmMemoryShed)
          }), (() => rw.addDistanceInUse())), uP.setShedUntilBallast();
          const ww = (0, gF.Z)(Ow),
            Pw = new bj.c(DP, {
              storedChunks: () => Jw.iJ(),
              gpuBytes: () => {
                var Pw;
                return null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.xJ()) && void 0 !== Pw ? Pw : 0
              },
              jsHeapBytes: bj.j,
              jsHeapFloorBytes: (0, bj.i)((0, PD.b)())
            });
          uP.setFootprint(Pw), Lp(Pw), (0, Ej.j)({
            footprint: () => {
              var ww, Uw;
              return null !== (ww = null === (Uw = Pw.last()) || void 0 === Uw ? void 0 : Uw.totalBytes) && void 0 !== ww ? ww : null
            },
            sheds: () => uP.shedCount
          }), (0, UD.i)("wasm", uP, HQ)
        }
        window.addEventListener("pagehide", CQ), document.addEventListener("visibilitychange", DQ), window.addEventListener("pagehide", uQ), window.addEventListener("pagehide", Xe), window.addEventListener("pagehide", Ne), !1;
        const [jP, pP] = (0, VF.e)(), oP = (0, Ej.e)();
        BK = (0, IF.h)((ww => {
          const Pw = (0, IF.n)(ww, (0, IF.e)());
          oP.setTarget(Pw);
          const Uw = (0, hj.h)(Pw, oP.distanceCeiling());
          return rw.setChunkAddDistance(Uw.horizontal, Uw.vertical)
        }), {
          horizontal: jP,
          vertical: pP
        }), rw.setAmbientOcclusion(!0 !== Tw.h.getItem("disableAmbientOcclusion")), rw.setPoseLod(!0 !== Tw.h.getItem(Rw.Y)), rw.setReleaseHiddenDayNight(function(ww, Pw) {
          return "ios" === ww || "rust_webgl1" === Pw
        }((0, bF.pageOperatingSystem)(), (0, mj.H)())), rw.setDebugLog(FF.N.Look, !0), rw.setDebugLog(FF.N.CameraSet, !0), (0, hp.startLookDebug)("wasm", {
          look: () => rw.takeDebugLog(FF.N.Look),
          cameraSets: () => rw.takeDebugLog(FF.N.CameraSet)
        }), (0, kD.l)("remesh") && (rw.setDebugLog(FF.N.Remesh, !0), LP = () => rw.takeDebugLog(FF.N.Remesh), np = new Wp((0, Ep.k)(), LP));
        var LP;
        const KP = function(ww, Pw, Uw, Fw) {
          const Dw = new su,
            uw = ww => Tw.h.getItem(ww);
          Dw.sync(uw, Pw), (0, sU.X)();
          const jw = (0, ow.o)("customBindingsChanged", (() => {
            Dw.sync(uw, Pw)
          }));
          (0, eD.h)(Pw);
          const pw = new Set,
            Lw = (0, bw.s)((() => {
              var ww;
              pw.size > 0 && (0, QD.l)() && !0 === (null === (ww = (0, wP.k)()) || void 0 === ww ? void 0 : ww.localPlayerAlive()) && ow.l.Kt("usedKeyboard")
            })),
            Kw = tu.e.heldSizer((() => (0, cU.n)(ww))),
            tw = Lu(ww, Pw, {
              prevents: ww => Dw.prevents(ww) && !(0, QD.I)(),
              keyPressed: ww => {
                Dw.moves(ww) && (pw.add(ww), (0, QD.l)() ? ow.l.Kt("usedKeyboard") : KD.k && (0, AP.i)(AP.d.get("gameState")) && !(0, QD.u)() && ow.l.Kt(Ew.R))
              },
              keyReleased: ww => {
                pw.delete(ww)
              },
              keysReleased: () => {
                pw.clear()
              },
              resized: () => {
                Au.j.measure(ww.getBoundingClientRect()), (0, eu.m)()
              },
              sizeCanvas: Kw,
              watchRenderScale: Pw => {
                const Uw = (0, cU.q)(ww, Pw),
                  Fw = tu.e.onRelease(Pw),
                  Dw = Ku.b.onRelease(Pw);
                return () => {
                  Uw(), Fw(), Dw()
                }
              },
              coverHeld: () => Ku.b.isHeld(),
              touchStarting: () => {
                Au.j.measure(ww.getBoundingClientRect())
              },
              viewShown: Uw,
              touchUiShown: () => AP.d.get("isTouchScreen"),
              ctrlCombosAreGames: QD.l,
              inspect: (ww, Pw, Uw) => {
                Dw.checks(Pw, Uw) && Fw(ww)
              },
              canLock: () => Pu(ww)
            }),
            ew = (0, BF.b)(Pw);
          return () => {
            jw(), Lw(), (0, eD.h)(null), ew(), tw()
          }
        }(nw, ((ww, Pw, Uw, Fw, Dw) => {
          yQ(rw, (() => {
            rw.rings.input.writeRecord(ww, Pw, Uw, Fw, Dw)
          })), !lL && (0, mu.g)(ww, Dw) && (0, mu.d)((() => {
            Ao !== rw || pt || rw.isStopped || !WQ() || be(rw, !1, "budget", !1)
          }))
        }), (() => Ut), (ww => {
          var Pw;
          null === (Pw = No) || void 0 === Pw || Pw.onEvent(ww)
        }));
        if (rw.isStopped) return KP(), null;
        Co = KP;
        const tP = () => !rw.isStopped && !jt;
        if (rw.isStopped) return null;
        Kt = (0, OP.R)((() => {
          "call" === (0, OP.p)() && rw.crash(sF.t, (0, OP.o)())
        }));
        const eP = (0, sF.J)(rw.rings.worker, (() => {
          be(rw, !1, document.hidden ? "all" : "budget")
        }));
        yo = function(ww, Pw, Uw) {
          return RQ().then((ww => {
            let {
              prefetchWorldgenWorker: Pw
            } = ww;
            Pw()
          }), (() => {})), new qp({
            module: (0, OP.t)(),
            decodeSettings: ww => {
              const Pw = (0, wP.u)();
              if (null === Pw) throw new Error("no game code to decode the world-gen seed with");
              return Pw.decodeMapSettings(ww)
            },
            loadWorker: OQ,
            onMapWithoutWorldgen: () => {
              cQ((ww => {
                let {
                  stopWorldgenWorkerPrefetch: Pw
                } = ww;
                Pw()
              }))
            },
            onLoadFailed: ww => {
              (0, cF.reportWorldgenLoadFailure)(ww, fo)
            },
            onWorkerLost: (ww, Pw) => {
              !async function(ww, Pw, Uw) {
                const Fw = ww === lp || ww.startsWith(dp);
                if (!Fw || Pw) return void Uw.Wt(Fw);
                const Dw = () => {
                  Uw.Wt(!0)
                };
                let uw;
                try {
                  uw = await Uw.scriptUrl()
                } catch {
                  return void Dw()
                }
                await Uw.staleOr({
                  site: sF.C,
                  error: new Error(`a world-gen worker's load failed (${ww}): ${uw}`),
                  urls: [uw]
                }, Dw)
              }(ww, Pw, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ww
                  } = await RQ();
                  return ww()
                },
                staleOr: (ww, Pw) => IQ(ww, Pw, {
                  stillWanted: Uw
                }),
                Wt: Pw => {
                  (0, cF.reportWorldgenWorkerLost)(ww, Pw, fo, {
                    build: (0, Yu.h)(),
                    ageMs: (0, XF.D)()
                  })
                }
              })
            },
            onStartTimeout: ww => {
              (0, cF.reportWorkerStartTimeout)(sF.C, ww, fo)
            },
            onGaveUp: ww => {
              (0, cF.reportWorldgenGaveUp)(ww, fo)
            },
            onMemoryStats: ww => {
              var Pw;
              null === (Pw = Jo) || void 0 === Pw || Pw.noteWorldgen(ww)
            },
            onMemoryGone: () => {
              var ww;
              null === (ww = Jo) || void 0 === ww || ww.worldgenGone()
            },
            write: (Uw, Fw, Dw, uw, jw) => {
              yQ(ww, (() => {
                ww.rings.worker.writeWorkerRecord(Uw, Fw, Dw, 0, uw, jw) || ww.crash(sF.C, `a world-gen record of kind ${Fw} did not fit the worker-in ring`)
              })), Pw()
            }
          })
        }(rw, eP, tP), To = function(ww, Pw) {
          return new Iu({
            module: (0, OP.t)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ww
              }, Pw] = await Promise.all([Uw.e(60).then((() => Uw(56476))), Promise.resolve().then((() => Uw(127))).then((ww => {
                let {
                  isMobile: Pw
                } = ww;
                return Pw()
              }), (() => !1))]);
              return {
                create: ww,
                count: (0, eU.d)(Pw),
                maxKeptLightStates: Pw || (0, tU.j)() ? 1 : void 0
              }
            },
            write: (Uw, Fw, Dw, uw, jw, pw) => {
              (0, eu.i)(), yQ(ww, (() => {
                ww.rings.worker.writeWorkerRecord(Uw, Fw, Dw, uw, jw, pw) || ww.crash(sF.o, `a meshing record of kind ${Fw} did not fit the worker-in ring`)
              })), Pw()
            },
            onWorkerLost: ww => {
              (0, cF.reportWorkerLost)(sF.o, ww, fo)
            },
            onLightFault: (ww, Pw) => {
              (0, cF.reportLightFault)(ww, Pw, fo)
            },
            onStartTimeout: ww => {
              (0, cF.reportWorkerStartTimeout)(sF.o, ww, fo)
            },
            onMemoryStats: (ww, Pw) => {
              var Uw;
              null === (Uw = Jo) || void 0 === Uw || Uw.noteMeshWorker(ww, Pw)
            },
            onMemoryGone: ww => {
              var Pw;
              null === (Pw = Jo) || void 0 === Pw || Pw.meshWorkerGone(ww)
            },
            fail: (Pw, Uw) => {
              const Fw = () => {
                ww.crash(sF.o, void 0 === Uw ? Pw : new Error(Pw, {
                  cause: Uw
                }))
              };
              void 0 !== Uw ? IQ({
                site: sF.o,
                error: Uw
              }, Fw) : Fw()
            }
          })
        }(rw, eP), Tt();
        const QP = (0, Qj.m)(oU.clientSideServerUrls.staticUrl, {
            onTableFailed: ww => {
              IQ({
                site: cF.MODEL_FEED_SITE,
                error: ww
              }, (() => {}), {
                stillWanted: tP
              })
            },
            packUrl: ww => {
              var Pw, Uw;
              return null !== (Pw = null === (Uw = Ye()) || void 0 === Uw ? void 0 : Uw.modelUrl(ww)) && void 0 !== Pw ? Pw : null
            }
          }),
          hP = function(ww, Pw, Uw) {
            const Fw = Uw => {
              var Fw, Dw;
              return null !== (Fw = null === (Dw = Pw()) || void 0 === Dw ? void 0 : Dw.drawnUrl(Uw)) && void 0 !== Fw ? Fw : ww.url(Uw)
            };
            return (0, tj.k)((0, Pj.m)(Fw), Uw)
          }(QP, (() => wL), Ye),
          EP = oP.sessionPace(),
          ZP = new Pj.g(hP, (ww => {
            console.warn(`${rp} image ${ww.key.kind}:${ww.key.index}:${ww.key.word} failed`, ww.error)
          }), {
            pace: EP
          });
        uL = ZP, jL = new oj(rw, hP, ((ww, Pw) => {
          void 0 === Pw ? console.warn(`${rp} ${ww}`) : ie(ww, Pw)
        }));
        const gP = new Kj.j(QP, function(ww, Pw) {
          let Fw = !1,
            Dw = null,
            uw = null;
          const jw = {
              onUnavailable: (Uw, Fw) => {
                uw ??= IQ({
                  site: cF.MODEL_POOL_SITE,
                  error: Uw,
                  urls: Fw
                }, (() => {
                  (0, cF.reportModelPoolFailure)(Uw, ww)
                }), {
                  stillWanted: Pw
                })
              },
              onWorkerLost: Pw => {
                (0, cF.reportWorkerLost)(cF.MODEL_POOL_SITE, Pw, ww)
              },
              onModuleRetry: (Pw, Uw) => {
                (0, cF.reportModelsModuleRetry)(Pw, Uw, ww)
              }
            },
            pw = Uw.e(62).then((() => Uw(56485))).then((ww => {
              let {
                pageModelPool: Pw
              } = ww;
              if (Fw) return null;
              const Uw = Pw(jw);
              return Dw = Uw.unlisten, PL = Uw.pool, Tt(), Uw.pool
            }), (ww => (Fw || jw.onUnavailable(ww, void 0), null)));
          return UL = () => {
            var ww;
            Fw = !0, null === (ww = Dw) || void 0 === ww || ww(), PL = null
          }, (ww, Pw) => pw.then((Uw => {
            var Fw;
            return null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.build(ww, Pw)) && void 0 !== Fw ? Fw : (0, Zj.t)(ww, "the model workers did not load")
          })).then((ww => null !== uw && (0, Zj.l)(ww) ? uw.then((() => ww)) : ww))
        }(Vw, tP), (ww => {
          ww.startup ? (lQ(), IQ({
            site: cF.MODEL_FEED_SITE,
            error: ww.error,
            urls: "" === ww.url ? void 0 : [ww.url]
          }, (() => {
            (0, cF.reportModelFailure)(ww, Vw)
          }))) : (0, cF.reportModelFailure)(ww, Vw)
        }), {
          pace: EP,
          onWritten: (ww, Pw) => {
            ZP.glbWritten(ww, Pw)
          },
          onTaken: (ww, Pw) => {
            ZP.glbTaken(ww, Pw)
          },
          onPackFileFailed: (ww, Pw) => {
            console.warn(`${rp} the texture pack's model file ${ww} failed: the shipped one loads`, Pw)
          }
        });
        wL = gP;
        const WP = new uj.g(rw);
        Mo = WP, WP.swap((ww => {
          const Pw = () => {
            (0, cF.reportTerrainTextureFailure)(ww, Vw)
          };
          if (zK) return void Pw();
          const Uw = () => !zK,
            Fw = null === ww.url ? void 0 : [ww.url];
          IQ({
            site: sF.z,
            error: ww.error,
            urls: Fw
          }, Pw, {
            stillWanted: Uw
          })
        })).then((ww => {
          null !== ww && (ww || rw.isStopped || console.warn(`${rp} the core refused the terrain textures: terrain draws untextured`), hL(rw))
        }));
        const nP = new PF(rw, ((ww, Pw) => {
          console.warn(`${rp} ${ww}`, ...void 0 === Pw ? [] : [Pw])
        }));
        nP.feed(), null !== Qw && function(ww, Pw, Fw, Dw, uw, jw) {
          let pw = null,
            Lw = null,
            Kw = !1;
          const tw = {
            textures: null,
            stop: () => {
              var ww, Pw;
              Kw = !0, null === (ww = Lw) || void 0 === ww || ww(), null === (Pw = pw) || void 0 === Pw || Pw(), ej.c.setSettled(null), null !== Bo && dt.clear(Bo)
            }
          };
          qo = tw, Lw = ke().follow((Lw => {
            null !== Lw && Promise.all([Uw.e(304), Uw.e(65)]).then((() => Uw(56427))).then((Uw => {
              let {
                PackTextures: ew
              } = Uw;
              if (Kw || ww.isStopped) return;
              const Qw = new ew({
                feed: Lw,
                terrain: Pw,
                backend: Fw,
                stopped: () => ww.isStopped,
                landed: () => {
                  hL(ww)
                },
                packSwapped: () => {
                  (0, tj.h)(Dw), jw.feed((() => async function(ww) {
                    const Pw = null === ww ? null : await ww.averageColours;
                    return null === Pw ? UF() : wF(Pw)
                  }(Qw.assets))), (0, Lj.g)(Qw.files()), uw.refresh().then((ww => {
                    null !== ww && console.info(`${rp} texture pack models: ${ww.resent} of ${ww.delivered} files written again, ${ww.refetched} refetched`)
                  }))
                },
                settled: (ww, Pw, Uw) => {
                  var Fw;
                  (ej.c.setSettled({
                    state: ww,
                    files: Pw
                  }), function(ww, Pw, Uw) {
                    const Fw = null === ww.gameSource && (0, TF.h)(ww.pack);
                    if (null === Pw) return;
                    const Dw = (0, OF.d)(Pw.error),
                      uw = Fw ? "settings" : Pw.source;
                    ow.l.Kt(OF.b, {
                      failure: Dw,
                      source: uw,
                      pack: JF(ww)
                    }), (0, cF.reportTexturePackKeptOut)(uw, Dw, Pw.error, Uw)
                  }(ww, Uw, fo), null === Uw) && function(ww) {
                    const Pw = Bo;
                    null !== Pw && dt.apply(Pw, ww).then((Pw => {
                      Pw && ww && console.info(`${rp} the texture pack's animations are in (${Object.keys(ww).length} files)`)
                    }))
                  }(null === (Fw = ww.pack) || void 0 === Fw ? void 0 : Fw.animations)
                },
                settling: () => {
                  ej.c.setSettled(null)
                },
                warn: ie,
                maxTextureSize: () => Promise.resolve((0, gF.Cb)(document.createElement("canvas")))
              });
              tw.textures = Qw, pw = Qw.start()
            }), (ww => {
              console.warn(`${rp} the texture pack's terrain didn't load: the built atlas stays`, ww)
            }))
          }))
        }(rw, WP, Qw, ZP, gP, nP);
        const lP = () => {
            rw.setTextureLayers("")
          },
          dP = ww => {
            (pU ??= Uw.e(80).then((() => Uw(56494))).then((ww => {
              let {
                TEXTURE_NAMES: Pw
              } = ww;
              return Pw
            }), (ww => {
              throw pU = null, ww
            })), pU).then((ww => {
              rw.setTextureLayers(ww) || rw.isStopped || (console.warn(`${rp} the core refused the texture names: textured Boxes draw textureNotFound`), lP())
            }), (Pw => {
              if (rw.isStopped) return;
              const [Uw, ...Fw] = ww;
              void 0 === Uw ? IQ({
                site: cF.TEXTURE_NAMES_SITE,
                error: Pw
              }, (() => {
                console.warn(`${rp} the texture names didn't load, so textured Boxes draw textureNotFound`, Pw), lP()
              }), {
                stillWanted: tP
              }) : setTimeout((() => {
                dP(Fw)
              }), Uw)
            }))
          };
        if (dP(to), null !== Qw && !await async function(ww, Pw, Uw, Fw, Dw, uw) {
            var jw;
            const pw = (0, gF.Z)(Uw);
            if (null === pw) return ww.crash(Xp, new Error(`this ${Fw} build has no openRenderer`)), !1;
            let ow;
            QK = pw, (0, AU.g)(pw);
            try {
              var Lw, Kw, tw, ew;
              const jw = null !== (Lw = null === (Kw = so) || void 0 === Kw ? void 0 : Kw.pagePreviews()) && void 0 !== Lw ? Lw : null,
                Qw = null !== (tw = null === (ew = so) || void 0 === ew ? void 0 : ew.previewModule(Uw)) && void 0 !== tw ? tw : null;
              if (null === jw || null === Qw) {
                null === jw || void 0 === jw || jw.endSession(!1), ow = (0, cU.e)().sampleCount, await (0, gF.f)(Pw, pw, uw, Be, ow, await Dw), ZU.c.noteOpened();
                const ww = (0, gF.u)(Uw);
                null === ww && console.warn(`${rp} this ${Fw} build has no image registry: sky and model images won't show`), (0, Dj.f)(ww)
              } else {
                (0, mj.e)() && await (0, aP.l)();
                const Uw = (0, mj.I)();
                if (null !== Uw) {
                  const Pw = (0, nF.j)(pw),
                    Fw = `${Uw.why}${void 0===Pw?"":` (${Pw.message})`}`;
                  return ww.crash(cF.RENDER_RELOAD_SITE, Uw.webgpu ? new Error(Fw) : new cF.GraphicsLostError(Fw)), !1
                }
                ow = await jw.bindSession(Qw, Pw, (async ww => (0, gF.F)(pw, Xp, uw, ww, Be, await Dw)))
              }
            } catch (cP) {
              return function(ww) {
                if (!Pt || !(0, WF.k)(ww) || (0, mj.e)()) return !1;
                if (!(0, NP.k)()) return NP.t && (ww.message += qe), !1;
                return (0, NP.z)(), (0, cF.reportGlOpenReload)(ww.message), Me(), me(`the renderer couldn't open (${ww.message})`), !0
              }(cP) || ww.crash(Xp, cP), !1
            }(function(ww, Pw) {
              const Uw = ww,
                {
                  requestCapture: Fw,
                  takeCapture: Dw
                } = Uw;
              if ("function" !== typeof Fw || "function" !== typeof Dw) return;
              const uw = {
                request() {
                  Fw.call(Uw, Pw)
                },
                take() {
                  var ww;
                  return null !== (ww = Dw.call(Uw)) && void 0 !== ww ? ww : null
                }
              };
              window[Oj] = uw
            })(Pw, ow), aK = ow, KK = !0;
            const Qw = performance.now();
            return eK.boundAtMs = null !== (jw = (0, mj.J)()) && void 0 !== jw ? jw : Qw, eK.indirectHangs = (0, mj.F)(), eK.restoresSkipped = (0, mj.N)(), console.info(`${rp} ${Fw} renderer bound at ${Math.round(Qw)} ms`), !ww.isStopped
          }(rw, Jw, Ow, Qw, Zw, sw)) return null;
        LL = "webgl" === Qw ? (0, Tj.f)(Ow) : null;
        const HP = LL;
        null !== HP && (0, Jj.i)((() => HP.fW()));
        null !== LL && null !== Ww && LL.ensure(Ww).catch((ww => {
          console.warn(`${rp} WebGL2's ${Ww} look did not load: a join asks again`, ww)
        }));
        null !== Qw && null !== aw && (dK = new XD(aw, sw !== nw, {
          runMid: ww => pt || lL ? FF.Lb.Refused : rw.renderMid(ww),
          midRefusal: ww => pt || lL ? gL : rw.midRefusal(ww),
          inGame: () => Ut && gQ() && ce()
        }));
        if (null !== Qw) {
          var qP, MP, mP;
          (0, rP.o)(Qw);
          const ww = function(ww, Pw, Uw) {
            return {
              canvas: Pw,
              maxTextureSize: dj,
              St: Uw,
              resize: (ww, Pw, Uw) => {
                (0, eD.k)(FF.qb.Resize, 0, ww / Uw, Pw / Uw, (0, eD.g)(Uw))
              },
              restoreSize: () => {
                const Pw = (0, cU.n)(ww);
                null !== Pw && (0, eD.k)(FF.qb.Resize, 0, Pw.cssWidth, Pw.cssHeight, (0, eD.g)(Pw.renderScale))
              },
              onFrameDrawn: ww => (Hj.add(ww), () => {
                Hj.delete(ww)
              })
            }
          }(nw, sw, (() => !rw.isStopped && gQ()));
          tK = ww, Uw.e(286).then((() => Uw(38318))).then((Pw => {
            let {
              devTools: Uw
            } = Pw;
            rw.isStopped || Uw.setHost(Mj(ww))
          }), (ww => {
            console.warn(`${rp} the developer tools didn't load: no captures this session`, ww)
          }));
          const Pw = "webgpu" === Qw && null !== (qP = null === tw || void 0 === tw || null === (MP = tw.adapter) || void 0 === MP ? void 0 : MP.vendor) && void 0 !== qP ? qP : null;
          AK = {
            backend: Qw,
            canvas: sw,
            element: nw,
            fallbackReason: null !== (mP = null === tw || void 0 === tw ? void 0 : tw.reason) && void 0 !== mP ? mP : null,
            adapterVendor: Pw
          }, Re();
          try {
            (0, eu.x)(Qw, sw, Pw)
          } catch (cP) {
            (0, eu.A)(), console.error(`${rp} the quality steps didn't start`, cP)
          }
        }
        const {
          storagePullBreaks: fP,
          splitPassBreaks: BP
        } = await Zw;
        BP && console.warn(`${rp} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const zP = function(ww, Pw, Uw) {
          var Fw;
          const Dw = null !== (Fw = null === ww || void 0 === ww ? void 0 : ww.reason) && void 0 !== Fw ? Fw : "none";
          return Vj.has(Dw) ? {
            messageKey: Pw ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Dw && "override" === (null === ww || void 0 === ww ? void 0 : ww.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: rj.has(Dw) && !Uw ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(tw, (0, gU.m)(), (0, nU.c)());
        if ((0, kD.l)("webgpuloss")) {
          var iP, kP;
          const ww = {
            backend: Qw,
            reason: null !== (iP = null === tw || void 0 === tw ? void 0 : tw.reason) && void 0 !== iP ? iP : null,
            source: null !== (kP = null === tw || void 0 === tw ? void 0 : tw.source) && void 0 !== kP ? kP : null,
            storagePullBreaks: fP,
            noWebGpu: zP.messageKey
          };
          (0, Qp.b)((Pw => {
            Pw.noteWasmPick(ww)
          }))
        }
        const xP = "webgpu" === Qw || "webgl" === Qw && (0, cj.j)();
        if (oL = (0, sP.h)(xP ? rw : null, xP && null !== (jw = null === (pw = so) || void 0 === pw ? void 0 : pw.pagePreviews().me) && void 0 !== jw ? jw : null, zP, ie, xP ? LL : null), pt) return null;
        if (uP.reserveAtJoin((0, bu.g)(null !== Nw && void 0 !== Nw ? Nw : vF.e)), rw.isStopped) return null;
        const vP = function() {
            const ww = (0, yj.g)();
            return null === ww ? null : new Rj(ww)
          }(),
          CP = ww => {
            var Pw, Uw;
            if (Ao === rw) {
              if (nL = performance.now(), sL = !1, null !== vP && void 0 !== vP && vP.skips(ww, ce())) return dL++, void requestAnimationFrame(CP);
              if (null === (Pw = dK) || void 0 === Pw || Pw.animationFrame(ww), null !== lK) try {
                lK.animationFrame(ww)
              } catch (cP) {
                Te(cP)
              }
              if (function(ww, Pw) {
                  return Pw && !pt && !lL && WQ() && gQ() && ww.framePaces(performance.now())
                }(rw, Ut)) {
                var Fw;
                if (dL++, CK.animationFrame(nL, "paced", Ut), rw.writePendingInput(), (0, bw.e)(ww, wQ), Oe(!1, ww), null !== lK) try {
                  lK.framePaced()
                } catch (cP) {
                  Te(cP)
                }
                return null === (Fw = dK) || void 0 === Fw || Fw.afterAnimationFrame(ww, "paced", nL), void requestAnimationFrame(CP)
              }
              be(rw, Ut, "budget", !0, "animationFrame") && (CK.animationFrame(nL, rw.lastFrameKind, Ut), (0, aU.k)(rw.lastFrameKind) && gQ() && (0, bw.e)(ww, wQ), Oe(Ut && rK, ww), NK.frame(rw.lastFrameKind, Ut && gQ(), ww), bK.frame(rw.lastFrameKind, Ut && gQ()), (0, aU.e)(rw.lastFrameKind) && gU.N.drew(), BQ(rw), uP.afterFrame(), null === (Uw = dK) || void 0 === Uw || Uw.afterAnimationFrame(ww, rw.lastFrameKind, nL), requestAnimationFrame(CP))
            }
          },
          yP = () => {
            requestAnimationFrame(CP), rw.warmBeforeJoin((0, Su.e)(null), sF.i.Home)
          };
        ! function(ww, Pw) {
          return function(ww, Pw, Uw) {
            return "after_answer" === Uw && ww && "webgpu" !== Pw
          }(ww, Pw, uU.c.wasm_boot_after_matchmake_v1)
        }(Pt, Qw) ? yP(): (0, FU.j)(Qo).then((() => {
          pt || rw.isStopped || yP()
        }));
        0 === Qt && function(ww) {
          if (ww.has("inputLog") && (0, au.i)((ww => {
              let {
                action: Pw,
                down: Uw,
                press: Fw
              } = ww;
              console.info(`${lu} input ${Pw} ${Uw?"down":"up"} press ${Fw} at ${performance.now().toFixed(1)}`)
            })), ww.has("inputDump")) {
            const ww = [];
            du = ww, Object.assign(window, {
              bloxdInputDump: () => ww.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Xo = function(ww) {
          let Pw = null;
          const Uw = () => {
              null !== Pw && (clearInterval(Pw), Pw = null)
            },
            Fw = () => {
              document.hidden ? Pw ??= setInterval((() => {
                VQ(ww) || Uw()
              }), Ko) : Uw()
            };
          return document.addEventListener("visibilitychange", Fw), Fw(), () => {
            Uw(), document.removeEventListener("visibilitychange", Fw)
          }
        }(rw), rw
      })(ww).then((ww => {
        var Uw;
        (Pw(fo), ko(null !== ww), null !== ww ? (dw = performance.now(), xw("ok"), yK.reach("core_ready", performance.now())) : (kw(), yK.done()), Yo(ww), null === ww) ? null === (Uw = so) || void 0 === Uw || Uw.pagePreviews().endSession(null === (0, OP.p)()): QL("booted")
      }), (ww => {
        Pw(fo), ko(!1), kw(), yK.done(), Yo(null), MQ({
          site: Np,
          error: ww,
          header: null
        }, fo)
      }))
    }

    function lt() {
      const ww = Bo;
      null !== ww && Et().then((Pw => {
        let {
          pageBuiltInAnimationPack: Uw
        } = Pw;
        Uw().provide(ww)
      }), (ww => {
        console.warn(`${rp} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ww)
      }))
    }
    const dt = new class {
      constructor(ww) {
        this.deps = ww, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(ww, Pw) {
        return this.load(ww, Pw, 0)
      }
      async load(ww, Pw, Uw) {
        var Fw;
        const Dw = ++this.latest,
          uw = this.deps.compiler;
        if (void 0 === Pw || null === Pw || "object" !== typeof Pw || 0 === Object.keys(Pw).length || null === uw) return this.drop(ww), !1;
        if ((null === (Fw = this.held) || void 0 === Fw ? void 0 : Fw.module) === ww && (0, eF.rd)(this.held.files, Pw)) return !1;
        try {
          const [Uw, Fw] = await Promise.all([uw(), this.deps.builtIns()]);
          if (Dw !== this.latest) return !1;
          const jw = await Uw(Pw, ZF, {
            builtIns: Fw
          });
          if (Dw !== this.latest) return !1;
          const pw = this.call(ww, jw);
          if (void 0 === pw) throw new EF("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ww,
              files: Pw
            },
            function(ww) {
              for (let Pw = 0; Pw + 2 < ww.length; Pw += 3) {
                ("error" === ww[Pw] ? console.error : console.warn)(`Animation for the texture pack: ${ww[Pw+1]}: ${ww[Pw+2]}`)
              }
            }(pw), !0
        } catch (pw) {
          var jw;
          if (Dw !== this.latest) return !1;
          this.drop(ww), 0 === Uw && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", pw);
          const Fw = (null !== (jw = this.deps.retryAfterMs) && void 0 !== jw ? jw : hF)[Uw];
          return void 0 === Fw || pw instanceof EF || (0, QF.l)(ww) || setTimeout((() => {
            Dw === this.latest && this.load(ww, Pw, Uw + 1)
          }), Fw), !1
        }
      }
      call(ww, Pw) {
        try {
          return ww.QJ(Pw)
        } catch (Uw) {
          throw (0, QF.n)(ww, Uw), Uw
        }
      }
      clear(ww) {
        this.latest++, this.drop(ww)
      }
      drop(ww) {
        const Pw = this.held;
        if (this.held = null, (null === Pw || void 0 === Pw ? void 0 : Pw.module) === ww && !(0, QF.l)(ww)) try {
          this.call(ww, null)
        } catch {}
      }
    }({
      compiler: oF.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ww
        } = await Et();
        return ww().whenSet()
      },
      warn: ie
    });
    async function Ht(ww, Pw) {
      let Fw = !1;
      await qt({
        matchmake: async () => {
          const {
            guestJoinTarget: Dw,
            guestJoinWithPack: uw
          } = await Uw.e(161).then((() => Uw(56392)));
          return Fw ? Dw(ww, Pw, Ge()) : (Fw = !0, uw(ww, Pw, (Pw => ve(ww, Pw)), Ge))
        },
        onFailure: ww => {
          (0, cF.showJoinFailure)(ww, fo)
        },
        rejoin: rt,
        invalidateTrafficCode: It
      })
    }
    async function qt(ww) {
      var Pw;
      let {
        matchmake: Uw,
        onFailure: Dw,
        rejoin: uw,
        invalidateTrafficCode: jw,
        pageReady: pw,
        signal: ow
      } = ww;
      const Lw = () => !0 === (null === ow || void 0 === ow ? void 0 : ow.aborted);
      let Kw;
      null === (Pw = et) || void 0 === Pw || Pw.cancel();
      const tw = ej.c.rejoinHold();
      GL = null, LQ(), (0, wD.d)();
      const ew = (0, XF.eb)("wasm", xQ);
      let Qw = !1,
        hw = performance.now();
      try {
        if (!await xo) return {
          kind: "stopped"
        };
        if (Lw()) return {
          kind: "bP"
        };
        Zt().catch((() => {}));
        let ww = await Uw();
        var Zw, gw;
        if (hw = performance.now(), !Lw()) kQ(null !== (Zw = null === (gw = ww.target.session) || void 0 === gw ? void 0 : gw.gameNameWithVariation) && void 0 !== Zw ? Zw : null);
        const Pw = () => performance.now() - ww.matchedAt <= ww.freshMs,
          Fw = mt(ww.target).catch((() => {}));
        if (Pw() && !Lw() && (Kw = new Ou(ww.target, {
            signal: ow
          })), Lw()) {
          if (tt) return {
            kind: "bP"
          }
        } else qQ();
        const Dw = performance.now();
        let jw = () => {};
        Lw() || (jw = function(ww, Pw) {
          vw(), ww || mw || null !== Mw && "ok" !== Mw || (mw = !0, (0, Ew.O)("wasm_boot_wait", performance.now(), `${qw}:${Pw()}:${(0,nw.i)()}`)), zw++;
          let Uw = !1;
          return () => {
            Uw || (Uw = !0, zw--)
          }
        }(zo, cP.n), null === ow || void 0 === ow || ow.addEventListener("abort", jw, {
          once: !0
        }));
        const tw = await io;
        if (jw(), null === ow || void 0 === ow || ow.removeEventListener("abort", jw), null === tw) return {
          kind: "stopped"
        };
        var Ww;
        if (function(ww) {
            var Pw, Uw;
            if (sw.b.markGameEngineConstructed(), Hw) return;
            Hw = !0;
            const Fw = Math.max(ww, null !== (Pw = Aw) && void 0 !== Pw ? Pw : ww);
            (0, aw.l)("ready", Math.max(0, (null !== (Uw = lw) && void 0 !== Uw ? Uw : Fw) - Fw) / 1e3)
          }(Dw), Lw() || (null !== lw && null !== dw ? (0, Ew.O)("wasm_core_ready", dw) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ww.target.session && co(ww.target.session.gameNameWithVariation)), await Fw, !Pw() && !Lw()) null === (Ww = Kw) || void 0 === Ww || Ww.rematched(), ww = await Uw(), hw = performance.now();
        if (Lw()) return {
          kind: "bP"
        };
        const ew = await async function(ww) {
          var Pw, Uw, Fw;
          let {
            signal: Dw,
            rejoin: uw = null,
            early: jw,
            pageReady: pw
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Dw && void 0 !== Dw && Dw.aborted) throw new DOMException("the join was left", "AbortError");
          const ow = (Lw = bL, Kw = performance.now(), null !== Lw && Kw - Lw < Bu);
          var Lw, Kw;
          bL = null;
          const tw = new AbortController,
            ew = null !== (Pw = null === (Uw = ww.session) || void 0 === Uw ? void 0 : Uw.gameNameWithVariation) && void 0 !== Pw ? Pw : null;
          kQ(ew), Yt({
            controller: tw,
            game: ew
          }), wK = null, null === (Fw = DK) || void 0 === Fw || Fw.abort(), DK = null, jK = !1, pK = null, oK.clear();
          const Qw = () => {
            (0, LU.k)(tw, (0, LU.i)(Dw))
          };
          null === Dw || void 0 === Dw || Dw.addEventListener("abort", Qw, {
            once: !0
          }), qQ();
          try {
            var hw, Zw, gw, Ww, nw, sw, aw;
            const Pw = await io;
            if (null === Pw || Pw.isStopped || pt) throw new Error("no core is running to join a game with");
            if (Pw.warmBeforeJoin((0, Su.e)(null !== (hw = null === (Zw = ww.session) || void 0 === Zw ? void 0 : Zw.gameNameWithVariation) && void 0 !== hw ? hw : null), sF.i.Play), ww.session && null !== oL) {
              const Pw = await Bt(oL.join(ww.session.gameNameWithVariation), tw.signal);
              if ((0, kD.l)("webgpuloss")) {
                const Uw = ww.session.gameNameWithVariation,
                  Fw = oL.couldntRunInJoinedGame();
                (0, Qp.b)((ww => ww.noteWasmJoin(Uw, Pw, Fw)))
              }
              if (null !== Pw) throw new sP.d(Pw)
            } else null !== oL && await Bt(oL.joinWithoutGame(), tw.signal);
            const [, , , {
              joinRoom: Uw
            }] = await Bt((0, DU.c)(Promise.all([(0, wP.m)(Pw), mt(ww), null === pw || void 0 === pw ? void 0 : pw(), Zt(), KL()]), tw.signal), tw.signal), Fw = ww.session, Dw = Fw ? {
              ...bt,
              attachSocket: Pw => {
                const Uw = je(Pw, ww.endpoint);
                var Dw;
                null !== Uw && (yL = {
                  conn: Uw,
                  info: Fw
                }, null === (Dw = RL) || void 0 === Dw || Dw(Fw.playerDbId));
                return Uw
              }
            } : bt, Lw = (0, DU.g)(tw.signal), Kw = {
              ...Dw,
              attachSocket: ww => (Lw(), Dw.attachSocket(ww))
            }, ew = await Uw(Kw, ww, {
              signal: tw.signal,
              early: jw
            }).finally(Lw).catch((ww => {
              throw function(ww) {
                if (!(ww instanceof tP.d)) return ww;
                if ("roomError" === ww.stage && null !== pK) return Mt(new tP.d(ww.message, ww.stage, ww.code, pK), ww);
                const Pw = "closed" === ww.stage && null !== PK ? oK.get(PK.conn) : void 0;
                return void 0 === Pw ? ww : Mt(new tP.d(ww.message, ww.stage, Pw.code, null, ww.socketOpened), ww)
              }(ww)
            }));
            if (xL !== tw) throw ew.leave(), new DOMException("the join was left", "AbortError");
            vt(ew), (0, Ej.e)().join(), null === (gw = To) || void 0 === gw || gw.newGame();
            const Qw = function(ww, Pw) {
              var Uw, Fw;
              const {
                session: Dw
              } = ww, uw = void 0 === Dw ? ww.joinOptions.lobbyName : Dw.lobbyName;
              return {
                endpoint: ww.endpoint,
                game: null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.gameNameWithVariation) && void 0 !== Uw ? Uw : ww.roomName,
                lobby: String(null !== uw && void 0 !== uw ? uw : null),
                sessionId: Pw,
                postCookies: null !== (Fw = ww.postCookies) && void 0 !== Fw ? Fw : null
              }
            }(ww, ew.seat.sessionId);
            kL.set(ew, Qw), Cu(Qw);
            const Aw = performance.now(),
              lw = {
                conn: ew.conn,
                rejoin: uw,
                game: null !== (Ww = null === (nw = ww.session) || void 0 === nw ? void 0 : nw.gameNameWithVariation) && void 0 !== Ww ? Ww : "",
                joinedAt: Aw,
                rejoinedAt: ow ? Aw : null,
                overflow: null
              };
            OL = lw,
              function(ww, Pw) {
                he();
                const Uw = {
                  endpoint: Pw,
                  roomId: ww.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new kF({
                    reconnect: (ww, Pw, Fw) => async function(ww, Pw, Uw, Fw) {
                      const {
                        roomId: Dw,
                        roomToken: uw
                      } = Ze(ww, Pw), jw = Ao;
                      if (null === jw || jw.isStopped || pt) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: pw
                      } = await Bt(Zt(), Uw), ow = {
                        ...bt,
                        attachSocket: Pw => cL !== ww || 0 === ww.heldConn ? (Pw.close(), null) : je(Pw, ww.endpoint, !0)
                      };
                      return pw(ow, ww.endpoint, Dw, uw, {
                        signal: Uw,
                        onAttached: Fw
                      })
                    }(Uw, ww, Pw, Fw),
                    releaseSeat: ww => {
                      !async function(ww, Pw) {
                        const {
                          roomId: Uw,
                          roomToken: Fw
                        } = Ze(ww, Pw);
                        try {
                          const {
                            leaveHeldSeat: Pw
                          } = await Zt();
                          await Pw(ww.endpoint, Uw, Fw)
                        } catch (Dw) {
                          console.warn(`${rp} the held seat of a game left while it reconnected couldn't be released`, Dw)
                        }
                      }(Uw, ww)
                    },
                    isLive: () => cL === Uw && null !== OL && !pt,
                    sG: ww => {
                      NL = ww, Qe()
                    },
                    onReconnected: ww => {
                      ! function(ww) {
                        const Pw = iL;
                        if (null !== Pw && Pw !== ww) {
                          const Uw = kL.get(Pw);
                          void 0 !== Uw && kL.set(ww, Uw), TK === Pw && (TK = ww),
                            function(ww, Pw) {
                              vU === ww && (vU = Pw)
                            }(Pw, ww), Pw.detach()
                        }
                        vt(ww)
                      }(ww)
                    },
                    onGaveUp: (ww, Pw) => {
                      ! function(ww, Pw, Uw) {
                        var Fw, Dw;
                        console.warn(`${rp} gave up reconnecting (${Uw.reason}, ${Uw.attempts} attempts)`, Uw.lastError), (0, cF.reportReconnectGaveUp)(Uw, fo);
                        const uw = null !== (Fw = null === (Dw = OL) || void 0 === Dw ? void 0 : Dw.rejoin) && void 0 !== Fw ? Fw : null;
                        Ee(ww, "gaveUp"), yt();
                        const jw = {
                          code: ww.dropCode,
                          name: null,
                          reason: jo,
                          canReconnect: !Pw,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Nt(jw, Pw ? null : uw, !1, {
                          reasonKey: po,
                          canPlayAgain: Pw
                        })
                      }(Uw, ww, Pw)
                    }
                  })
                };
                cL = Uw, null !== TL && TL.conn === ww.conn && Uw.resume.onInitialInfo(TL)
              }(ew, ww.endpoint), performance.mark(Gj.e), null === (sw = qK) || void 0 === sw || sw.joined(), null === (aw = MK) || void 0 === aw || aw.joined(), (0, Ew.O)("wasm_joined", Aw), yK.reach("joined", Aw), Pw.warmBeforeJoin(new Uint32Array, sF.i.Joined), setTimeout((() => {
                iL === ew && (0, Ew.w)()
              }), 0), lt(), console.info(`${rp} joined ${ww.roomName} as ${ew.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const dw = wK;
            wK = null, null !== dw && ct(lw, dw.mask, dw.frames);
            const Hw = oK.get(ew.conn);
            return oK.clear(), void 0 !== Hw && (vt(null), Xt(ew.conn, Hw.code, Hw.reason)), ew
          } finally {
            var Aw;
            null === Dw || void 0 === Dw || Dw.removeEventListener("abort", Qw), xL === tw && Gt(iL, null), (null === (Aw = PK) || void 0 === Aw ? void 0 : Aw.join) === tw && (PK = null)
          }
        }(ww.target, {
          signal: ow,
          rejoin: uw(ww.target),
          early: Kw,
          pageReady: pw
        });
        return Qw = !0, {
          kind: "joined",
          game: ew
        }
      } catch (Bw) {
        if (Bw instanceof DOMException && "AbortError" === Bw.name || Lw()) return {
          kind: "bP"
        };
        if (pt) return {
          kind: "stopped"
        };
        if (jK && (jK = !1, await jw().catch((ww => {
            console.warn(`${rp} the cached traffic code could not be dropped`, ww)
          }))), !tt && null === await io) return {
          kind: "stopped"
        };
        if (Bw instanceof sP.d) return Dw(Bw, performance.now() - hw), {
          kind: "failed",
          error: Bw,
          reloading: !1
        };
        const ww = Bw instanceof tP.d && Bw.code === Fw.e.outdatedVersion.code,
          Pw = () => null === iL,
          Uw = await IQ({
            site: cF.JOIN_SITE,
            error: Bw,
            outdated: ww
          }, (() => {
            Dw(Bw, performance.now() - hw)
          }), {
            stillWanted: Pw
          });
        return {
          kind: "failed",
          error: Bw,
          reloading: Uw
        }
      } finally {
        var fw;
        Qw || ew.end(), ej.c.releaseHold(tw);
        const ww = null === (fw = Kw) || void 0 === fw ? void 0 : fw.release();
        ww && (0, cF.reportUnusedSeat)(ww, fo)
      }
    }

    function Mt(ww, Pw) {
      return ww.stack = Pw.stack, ww
    }

    function mt(ww) {
      return ww.session ? Oo.forJoin(ww.session.gameNameWithVariation) : Promise.resolve()
    }

    function ft(ww, Pw) {
      Oo.ahead(ww, Pw)
    }

    function Bt(ww, Pw) {
      return (0, LU.p)(Pw), new Promise(((Uw, Fw) => {
        const Dw = () => {
          Fw((0, LU.i)(Pw))
        };
        Pw.addEventListener("abort", Dw, {
          once: !0
        }), ww.then((ww => {
          Pw.removeEventListener("abort", Dw), Uw(ww)
        }), (ww => {
          Pw.removeEventListener("abort", Dw), Fw(ww)
        }))
      }))
    }

    function zt() {
      Yt(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function Yt(ww) {
      var Pw, Uw, Fw;
      let Dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var uw;
      (FQ(null === ww ? "left" : "replaced"), null === ww && yK.done(), null === (Pw = MK) || void 0 === Pw || Pw.left(), function() {
        const ww = cL;
        null !== ww && Ee(ww, "left")
      }(), null === vo || vo.left) || (vo.left = !0, null === (uw = (0, wP.k)()) || void 0 === uw || uw.socketLeft(), (0, Qw.t)({
        websocketUrl: null
      }));
      xL && (0, LU.k)(xL, new DOMException("the join was left", "AbortError")), yt(null !== ww), null === (Uw = oL) || void 0 === Uw || Uw.leave();
      const jw = iL;
      null !== ww && ej.c.setGame(ww.game), Gt(null, null !== (Fw = null === ww || void 0 === ww ? void 0 : ww.controller) && void 0 !== Fw ? Fw : null), (0, Ej.e)().leave(Dw), null === jw || void 0 === jw || jw.leave(), null === ww && (kt = !0, xt()), Ct(0), (0, UU.h)()
    }

    function St() {
      return null !== Ao && 0 !== (Ao.headerWord(DF.J.LoadSteps) & DF.X.PlayerBound) && WQ() && !NK.isShown()
    }

    function it() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Pw = performance.now();
      return (0, qF.m)(ww, Pw - UK, Pw - FK)
    }
    let kt = !1;

    function xt() {
      const ww = Ao;
      !kt || lL || Ut || (kt = !1, pt || null === ww || ww.isStopped || ww.releaseLeftGame())
    }

    function Gt(ww, Pw) {
      null !== Pw && Pw !== xL && (IK = document.hidden), null === ww ? XK.end() : null === iL && XK.join(St);
      const Uw = ww !== iL;
      if (iL = ww, xL = Pw, JK.joined(ww), Uw && null !== lK) try {
        lK.joinChanged()
      } catch (Fw) {
        Te(Fw)
      }
      null === iL && null === xL || (kt = !1), null === iL && null === xL && ej.c.setGame(void 0)
    }

    function vt(ww) {
      Gt(ww, xL)
    }

    function Ct(ww) {
      const Pw = Ao;
      return null !== ho && !pt && null !== Pw && !Pw.isStopped && (!!ho(tP.l, 0, (0, tP.A)(ww)) && (ML = !0, 0 === ww || lL || be(Pw, !1, "all"), !0))
    }

    function yt() {
      var ww, Pw;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, XF.g)();
      const Uw = null !== (ww = null === (Pw = OL) || void 0 === Pw ? void 0 : Pw.overflow) && void 0 !== ww ? ww : null;
      OL = null, null !== Uw && (0, cF.reportEventOverflow)(Uw, fo)
    }

    function Rt() {
      null !== iL || null !== xL ? zt(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : pe()
    }

    function Ot(ww, Pw) {
      console.warn(`${rp} the event buffer refused records in ${Pw} frames (categories ${ww})`), pt || (null !== OL ? ct(OL, ww, Pw) : null !== xL && function(ww, Pw, Uw) {
        var Fw;
        const Dw = function(ww, Pw) {
          return null === ww ? "drop" : ww.activated ? "keep" : 0 !== (Pw & DF.w.NetSession) ? "fail" : "drop"
        }((null === (Fw = PK) || void 0 === Fw ? void 0 : Fw.join) === ww ? PK : null, Pw);
        "keep" === Dw ? wK = {
          mask: Pw,
          frames: Uw
        } : "fail" === Dw && (0, LU.k)(ww, new Error("the join's net session was lost to an event overflow"))
      }(xL, ww, Pw))
    }

    function ct(ww, Pw, Uw) {
      const Fw = ww.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Fw.frames += Uw, Fw.acks++, Fw.mask |= Pw;
      const Dw = function(ww, Pw, Uw) {
        if (0 === (ww & DF.w.NetSession)) return "none";
        const Fw = null !== Pw.rejoinedAt && Uw - Pw.rejoinedAt < zu;
        return null === Pw.rejoin || Fw ? "fail" : "rejoin"
      }(Pw, ww, performance.now());
      "none" !== Dw && queueMicrotask((() => {
        if (OL !== ww) return;
        const Pw = "rejoin" === Dw && it();
        Fw.outcome = Pw ? "rejoined" : "failed", Nt(function(ww, Pw) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ww,
            automaticallyReconnect: Pw,
            requiresRefresh: !1
          }
        }(null !== ww.rejoin, Pw), ww.rejoin, Pw), zt(), Pw && (bL = performance.now())
      }))
    }

    function Tt() {
      Pt && function(ww, Pw) {
        let {
          mesh: Uw,
          worldgen: Fw,
          modelPool: Dw
        } = ww;
        "landingPage" === Pw ? (null === Uw || void 0 === Uw || Uw.stopWorkers(), null === Fw || void 0 === Fw || Fw.stopWorker(), null === Dw || void 0 === Dw || Dw.stopWorkers()) : ((0, AP.i)(Pw) || "inGame" === Pw) && (null === Uw || void 0 === Uw || Uw.restartWorkers(), null === Dw || void 0 === Dw || Dw.startWorkers())
      }({
        mesh: To,
        worldgen: yo,
        modelPool: PL
      }, AP.d.get("gameState"))
    }

    function Jt(ww) {
      Ut = ww, Ft && Vt(Ft, ww), xt()
    }

    function Vt(ww, Pw) {
      ww.style.visibility = Pw ? "visible" : "hidden"
    }

    function rt(ww) {
      var Pw;
      const Uw = ww.roomName,
        Fw = null !== (Pw = ww.joinOptions.lobbyName) && void 0 !== Pw ? Pw : null;
      return () => {
        Ht(Uw, Fw)
      }
    }

    function It() {
      return Uw.e(161).then((() => Uw(56392))).then((ww => {
        let {
          invalidateGuestTrafficCode: Pw
        } = ww;
        return Pw()
      })).catch((ww => {
        console.warn(`${rp} the cached traffic code could not be dropped`, ww)
      }))
    }

    function Xt(ww, Pw, Uw) {
      var Dw, uw, jw;
      let pw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (pt) return;
      if ((null === (Dw = OL) || void 0 === Dw ? void 0 : Dw.conn) !== ww) return void(null !== xL && oK.set(ww, {
        code: Pw,
        reason: Uw
      }));
      FQ("lost");
      const ow = (null === (uw = TK) || void 0 === uw ? void 0 : uw.conn) !== ww,
        {
          rejoin: Lw,
          game: Kw,
          joinedAt: tw
        } = OL;
      yt(), he();
      const ew = (0, LP.e)(Pw, (0, iu.c)(ww));
      if (console.info(`${rp} the game's connection closed with code ${Pw} (${null!==(jw=ew.name)&&void 0!==jw?jw:"unrecognised"})`), Pw === Fw.e.gameOrPluginKick.code || pw || (0, cF.reportDisconnect)(ew, fo, {
          closeReason: Uw,
          sinceJoinedMs: performance.now() - tw,
          game: Kw
        }), ew.requiresRefresh) {
        const ww = "outdatedVersion" === ew.name,
          Uw = new Error(`the game's connection closed with code ${Pw}`),
          Fw = () => null === OL && null === xL;
        return void IQ({
          site: cF.JOIN_SITE,
          error: Uw,
          outdated: ww
        }, (() => {
          Fw() && Nt(ew, null, !1)
        }), {
          stillWanted: Fw
        })
      }
      const Qw = ew.canReconnect ? Lw : null,
        hw = null !== Qw && (ew.automaticallyReconnect || ow && IK && "inactivity" === ew.name) && it(Pw);
      Nt(ew, Qw, hw)
    }

    function Nt(ww, Pw, Uw) {
      var Dw;
      let uw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (jt) return;
      ej.c.unwantedLeave(Uw && null !== Pw && 0 === uK.size), null === (Dw = DK) || void 0 === Dw || Dw.abort();
      const jw = new AbortController;
      DK = jw;
      const pw = null === Pw ? null : () => {
        jw.signal.aborted || (jw.abort(), Pw())
      };
      if (Uw && null !== pw) {
        const Pw = ww.code === Fw.e.roomOutOfMemory.code;
        UK = performance.now(), Pw && (FK = UK);
        const Uw = new RU.e(qF.e, (() => {
          UK = performance.now(), Pw && (FK = UK), pw()
        }));
        jw.signal.addEventListener("abort", (() => {
          Uw.stop()
        }))
      }
      const ow = {
        code: ww.code,
        name: ww.name,
        reason: ww.reason,
        reasonKey: uw.reasonKey,
        reconnect: pw,
        reconnecting: Uw,
        requiresRefresh: ww.requiresRefresh,
        canPlayAgain: uw.canPlayAgain
      };
      if (uK.size > 0)
        for (const Fw of [...uK]) try {
          Fw(ow)
        } catch (Lw) {
          console.error(`${rp} an unwanted-leave listener threw`, Lw)
        } else GP((0, SP.g)(ww, null !== pw, Uw), jw.signal).then((Pw => {
          Pw && (null !== pw ? pw() : ww.requiresRefresh && (0, aP.h)())
        }))
    }
    const bt = {
      attachSocket: ww => je(ww),
      onConnection: ww => (LK.add(ww), () => {
        LK.delete(ww)
      }),
      sendRaw: (ww, Pw) => {
        const Uw = vo;
        return null !== Uw && Uw.conn === ww && aQ(Uw, Pw)
      },
      leaveRoom: Ct,
      closeSocket: ww => {
        var Pw;
        (null === (Pw = vo) || void 0 === Pw ? void 0 : Pw.conn) === ww && pe()
      },
      flushNet: oe
    };

    function we(ww) {
      var Pw;
      let {
        aux: Uw,
        payload: Fw
      } = ww;
      null === (Pw = Ao) || void 0 === Pw || Pw.queueOptions(Uw, Fw)
    }

    function Pe(ww, Pw) {
      we(function(ww, Pw) {
        return kj = ww ? {
          preventMovement: Pw
        } : null, ww ? xj(Pw) : {
          aux: FF.ec.AdEnd,
          payload: ij
        }
      }(ww, Pw))
    }

    function Ue(ww) {
      var Pw;
      zL = ww, null === (Pw = Ao) || void 0 === Pw || Pw.setUiPrefs(ww)
    }

    function Fe(ww, Pw) {
      mo.setMaster(ww, Pw)
    }

    function De(ww) {
      var Pw;
      YL = ww, null === (Pw = Ao) || void 0 === Pw || Pw.setEnvPrefs(ww)
    }

    function ue(ww) {
      var Pw;
      SL = ww, null === (Pw = Ao) || void 0 === Pw || Pw.setLookPrefs(ww)
    }

    function je(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ww.url).origin,
        Fw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ww.readyState === WebSocket.CLOSING || ww.readyState === WebSocket.CLOSED) return console.warn(`${rp} a closing or closed socket can't be attached`), null;
      const Dw = Ao;
      if (!Dw || Dw.isStopped) return console.warn(`${rp} no core is running to attach a socket to`), ww.close(), null;
      if (null === (0, wP.k)()) return console.warn(`${rp} the game has not started to attach a socket to`), ww.close(), null;
      if (EL > FF.v) return console.warn(`${rp} this core has attached all the sockets it can; reload to play on`), ww.close(), null;
      if (ML && !lL && (be(Dw, !1, "all"), Dw.isStopped || pt)) return ww.close(), null;
      pe();
      const uw = EL++;
      if (!se(Dw, "open", uw, Fw ? FF.dc.Resume : 0)) return ww.close(), null;
      Fw || PU.b.reset(), PK = null === xL ? null : {
        join: xL,
        conn: uw,
        activated: !1
      }, ww.binaryType = "arraybuffer";
      const jw = new xF((() => {
          ! function(ww, Pw) {
            if (vo !== Pw || ww.isStopped || null === te(Pw, Do)) return;
            Pw.detach(), vo = null, Ke(ww, Pw, Do, "", !0), Pw.ws.close()
          }(Dw, pw)
        })),
        pw = {
          ws: ww,
          conn: uw,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Fw,
          token: null,
          detach: () => {
            jw.dispose(), ww.removeEventListener("message", ow), ww.removeEventListener("open", Lw), ww.removeEventListener("close", Kw)
          }
        },
        ow = ww => {
          if (ww.data instanceof ArrayBuffer) {
            var Pw;
            const Uw = new Uint8Array(ww.data);
            jw.heard(), pw.token = null !== (Pw = (0, GF.d)(Uw)) && void 0 !== Pw ? Pw : pw.token,
              function(ww, Pw, Uw) {
                yQ(ww, (() => {
                  ww.rings.net.writeFrame(Pw, Uw) || ww.crash(sF.q, `a socket frame of ${Uw.byteLength} bytes did not fit the net-in ring`)
                }));
                const Fw = ww.rings.net.cursor >= Fo;
                !JQ() && (Fw || ww.netWrittenSinceFrame >= Uo) && be(ww, !1, document.hidden ? "all" : "budget");
                rQ(ww)
              }(Dw, uw, Uw)
          }
        },
        Lw = () => {
          Fw || (0, Ew.O)("wasm_socket_open", performance.now());
          for (const Pw of pw.pending.splice(0)) ww.send(Pw);
          pw.pendingBytes = 0
        },
        Kw = ww => {
          if (vo === pw && Dw.rings.net.cursor > 0 && be(Dw, !1, "all"), vo === pw) {
            if (pw.detach(), vo = null, Ke(Dw, pw, ww.code, ww.reason) || Le(Dw, pw)) return;
            se(Dw, "close", uw), ee(uw, pw.left), Xt(uw, ww.code, ww.reason)
          }
        };
      return ww.addEventListener("message", ow), ww.addEventListener("open", Lw), ww.addEventListener("close", Kw), vo = pw, null === (Pw = (0, wP.k)()) || void 0 === Pw || Pw.socketAttached(uw), (0, Qw.t)({
        websocketUrl: Uw
      }), uw
    }

    function pe() {
      const ww = vo;
      if (!ww) return;
      const Pw = Ao,
        Uw = ww.resume;
      Uw && (oe(), vo !== ww) || (vo = null, ww.detach(), ww.ws.close(), null !== Pw && (Le(Pw, ww) || Uw && Ke(Pw, ww, uo)) || (null !== Pw && se(Pw, "close", ww.conn), ee(ww.conn, ww.left)))
    }

    function oe() {
      const ww = Ao;
      null !== ww && !ww.isStopped && !pt && !lL && ww.rings.net.cursor > 0 && be(ww, !1, "all")
    }

    function Le(ww, Pw) {
      var Uw;
      if (!Pw.resume) return !1;
      const Fw = cL;
      return null !== Fw && null !== Pw.token && "" !== Pw.token && (Fw.pendingHold = {
        conn: Pw.conn,
        token: `${Fw.roomId}:${Pw.token}`
      }), se(ww, "close", Pw.conn), null === (Uw = (0, wP.k)()) || void 0 === Uw || Uw.socketDetached(Pw.conn), !0
    }

    function Ke(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const uw = te(Pw, Uw);
      if (null === uw) return !1;
      const {
        held: jw,
        token: pw,
        game: ow,
        joinedAt: Lw
      } = uw;
      if (!se(ww, "close", Pw.conn, FF.z.Held)) return !0;
      console.warn(`${rp} the game's connection ${Dw?"went silent":`dropped with code ${Uw}`}, holding it`);
      const Kw = {
        closeReason: Fw,
        sinceJoinedMs: performance.now() - Lw,
        game: ow
      };
      return (0, cF.reportDisconnect)((0, LP.e)(Uw), fo, Kw, Dw ? "silent" : void 0), jw.heldConn = Pw.conn, jw.dropCode = Uw, jw.pendingHold = {
        conn: Pw.conn,
        token: `${jw.roomId}:${pw}`
      }, lL || be(ww, !1, "all"), !0
    }

    function te(ww, Pw) {
      const Uw = cL,
        Dw = OL,
        uw = ww.token;
      return null === Uw || null === Dw || pt || ww.left || Dw.conn !== ww.conn || null === uw || "" === uw ? null : (0, Fw.k)(Pw) && Uw.resume.canHoldSeat() ? {
        held: Uw,
        token: uw,
        game: Dw.game,
        joinedAt: Dw.joinedAt
      } : null
    }

    function ee(ww, Pw) {
      var Uw;
      null === (Uw = (0, wP.k)()) || void 0 === Uw || Uw.closeGame(ww), (0, Sj.c)().close(ww), Pw || (0, Qw.t)({
        websocketUrl: null
      })
    }

    function Qe() {
      const ww = NL;
      if (null === ww) return;
      const Pw = (0, wP.k)();
      pt || null === Pw || Pw.sG(ww) ? NL = null : performance.now() - mL.pause >= Lo && (mL.pause = performance.now(), console.warn(`${rp} the cmd ring had no room for SetPaused(${ww}): written before the next frame`))
    }

    function he() {
      const ww = cL;
      cL = null, null === ww || void 0 === ww || ww.resume.dispose()
    }

    function Ee(ww, Pw) {
      var Uw, Fw;
      const {
        heldConn: Dw
      } = ww, uw = ww.resume.resumingConn;
      ww.heldConn = 0, ww.pendingHold = null, cL === ww && (cL = null), "left" === Pw ? ww.resume.leave() : ww.resume.dispose(), 0 === XL || (null === (Uw = vo) || void 0 === Uw ? void 0 : Uw.conn) !== XL || "left" === Pw && (null === (Fw = iL) || void 0 === Fw ? void 0 : Fw.conn) === XL || ne(XL), "gaveUp" === Pw && 0 !== uw && ne(uw), 0 !== Dw && "refused" !== Pw && (console.info(`${rp} the game held through its drop ${"left"===Pw?"was left":"is given up"}`), null === Ao || Ao.isStopped || se(Ao, "close", Dw), ee(Dw, !1))
    }

    function Ze(ww, Pw) {
      const Uw = Pw.indexOf(":");
      return {
        roomId: Uw < 0 ? ww.roomId : Pw.slice(0, Uw),
        roomToken: Pw.slice(Uw + 1)
      }
    }

    function ge(ww) {
      (0, Ww.logClientMeasurement)("join_preload", ww, {
        client: "wasm"
      })
    }

    function We(ww) {
      var Pw;
      TL = ww;
      const Uw = ww.replayOffer && IL !== ww.conn;
      rL = Uw ? ww.conn : 0, JL = Uw || VL.has(ww.conn) ? 0 : ww.conn, Cw.admitted(), ww.conn === XL && (XL = 0);
      const Fw = cL;
      null !== Fw && (null === (Pw = OL) || void 0 === Pw ? void 0 : Pw.conn) === ww.conn && Fw.resume.onInitialInfo(ww)
    }

    function ne(ww) {
      var Pw;
      const Uw = vo;
      (null === Uw || void 0 === Uw ? void 0 : Uw.conn) === ww && (Uw.left = !0, null === (Pw = (0, wP.k)()) || void 0 === Pw || Pw.socketLeft(), (0, Qw.t)({
        websocketUrl: null
      }), Ct(ww) ? setTimeout((() => {
        vo === Uw && pe()
      }), tP.h) : pe())
    }

    function se(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Dw = !1;
      return yQ(ww, (() => {
        const {
          net: uw
        } = ww.rings;
        Dw = "open" === Pw ? uw.writeOpen(Uw, Fw) : uw.writeClose(Uw, Fw), Dw || ww.crash(sF.q, `a socket ${Pw} did not fit the net-in ring`)
      })), Dw
    }

    function ae(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Dw = "noContext" === Pw ? "noContext" : "blockedAfterLoss" === Pw ? "graphicsLost" : ww;
      (0, cF.showUnsupported)(Dw, "unsupported", Uw, {
        ...Fw,
        decline: Pw
      })
    }
    const Ae = 1500;

    function le(ww) {
      return (0, gF.x)(ww) && (0, gF.z)(ww)
    }
    const de = "wasmNoContextWaited";

    function He(ww, Pw) {
      const Uw = (0, gF.z)(ww),
        Fw = Uw ? (0, gF.zb)() : "",
        Dw = Pw || (0, gF.nb)(Fw) ? "blockedAfterLoss" : Uw ? "noContext" : "unsupported",
        uw = `No WebGPU or WebGL2, and WebGL1 lacks ${ww.missing.join(", ")}`;
      return {
        decline: Dw,
        detail: "" === Fw ? uw : `${uw}; ${Fw}`,
        details: {
          missing: ww.missing.join(",")
        },
        retries: "unsupported" !== Dw && Pt
      }
    }
    const qe = "; again after a reload";

    function Me() {
      try {
        lQ()
      } catch (ww) {
        console.warn(`${rp} stopping before the reload threw`, ww)
      }
    }

    function me(ww) {
      console.warn(`${rp} ${ww}: reloading once more onto the wasm client`), (0, mj.w)(), (0, cF.flushCrashReports)(aP.c).then(aP.h, aP.h)
    }

    function fe() {
      return Pt && "address" !== NP.m.reason
    }

    function Be(ww, Pw, Uw, Fw) {
      return EK(ww, Pw, Uw, Fw)
    }

    function ze() {
      null === WK || null === Ao || Ao.isStopped || pt || null !== FL || null === ho || (FL = WK(ho, ie, ke().follow))
    }

    function Ye() {
      var ww, Pw, Uw;
      return null !== (ww = null === (Pw = qo) || void 0 === Pw || null === (Uw = Pw.textures) || void 0 === Uw ? void 0 : Uw.files()) && void 0 !== ww ? ww : null
    }

    function Se(ww) {
      ke().follow((Pw => {
        null !== Pw && Promise.all([Promise.all([Uw.e(304), Uw.e(65)]).then((() => Uw(56452))), (0, mj.O)()]).then((ww => {
          let [{
            followPagePackFiles: Uw
          }, Fw] = ww;
          const Dw = null === Fw || (0, gF.x)(Fw) ? "webgl" : Fw.backend;
          Uw(Pw, tj.g, Dw, (ww => {
            tj.g.setPageFiles(ww)
          }), ie)
        }), (Pw => {
          console.warn(`${rp} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Pw), ww()
        }))
      }))
    }

    function ie(ww, Pw) {
      console.warn(`${rp} ${ww}`, Pw)
    }

    function ke() {
      return Ho ??= new Xj({
        load: ww => Promise.all([Uw.e(304), Uw.e(81)]).then((() => Uw(56458))).then((Pw => {
          let {
            startPageTexturePackFeed: Uw
          } = Pw;
          return Uw(ie, ww)
        })),
        store: Tw.e,
        Wt: ww => {
          io.then((() => {
            (0, cF.reportTexturePackFeedLoadFailure)(ww, fo)
          }))
        }
      }), Ho
    }
    const xe = ww => ke().follow(ww);

    function Ge() {
      return ke().loaded()
    }
    const ve = function(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Dw = 0;
        return async function(uw, jw) {
          let pw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const ow = ++Dw,
            Lw = Fw() + Pw,
            Kw = await
          function(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Fw => {
              const Dw = setTimeout((() => {
                Fw(null), ww.then((ww => {
                  null !== ww && (ww.joinedWithout(), Uw(ww))
                }))
              }), Pw);
              ww.then((ww => {
                clearTimeout(Dw), Fw(ww)
              }))
            }))
          }(ww(uw), Pw, (ww => {
            ow === Dw && pw() && jw(ww, Fw() + Pw).catch((ww => {
              Uw("the texture pack step after the join failed", ww)
            }))
          }));
          return null === Kw ? null : jw(Kw, Lw)
        }
      }((ww => (0, yP.j)(ww) ? ke().request() : ke().forJoin()), Ij.c, ie),
      Ce = function(ww, Pw) {
        let Uw = !1;
        return {
          setGamePackConfirm: ww => {
            Uw = null !== ww, Pw(ww)
          },
          packStep: (Pw, Fw, Dw) => ww(Pw, Fw, (() => Uw && Dw()))
        }
      }(ve, (ww => {
        ke().setGamePackConfirm(ww)
      }));

    function ye(ww) {
      Ce.setGamePackConfirm(ww)
    }

    function Re() {
      if (pt || null !== lK || null === nK || null === AK) return;
      const {
        backend: ww,
        canvas: Pw,
        fallbackReason: Uw,
        adapterVendor: Fw
      } = AK, Dw = nK;
      nK = null;
      try {
        lK = Dw({
          backend: ww,
          canvas: Pw,
          fallbackReason: Uw,
          adapterVendor: Fw,
          joinedGame: () => pt ? null : iL,
          canSend: () => !pt && null !== iL && iL.conn === JL,
          inGame: ce,
          shaderPackReach: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = oL) || void 0 === Pw ? void 0 : Pw.reachInJoinedGame()) && void 0 !== ww ? ww : null
          },
          shaderPackImpl: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = oL) || void 0 === Pw ? void 0 : Pw.implInJoinedGame()) && void 0 !== ww ? ww : null
          },
          shaderPackSpotFrames: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = Ao) || void 0 === Pw ? void 0 : Pw.shaderPackSpotFrames()) && void 0 !== ww ? ww : null
          },
          Lk: () => DL,
          msaa: () => aK > 1,
          writeCmd: (ww, Pw, Uw) => null !== ho && ho(ww, Pw, Uw),
          takeFailedMeshJobs: () => {
            var ww, Pw;
            return null !== (ww = null === (Pw = To) || void 0 === Pw ? void 0 : Pw.takeFailedMeshJobs()) && void 0 !== ww ? ww : 0
          },
          readLoadCounts: ww => {
            var Pw, Uw;
            return null !== (Pw = null === (Uw = Ao) || void 0 === Uw ? void 0 : Uw.readLoadCounts(ww)) && void 0 !== Pw && Pw
          },
          mainStalled: (ww, Pw, Uw, Fw) => {
            (0, cF.reportMainStall)(ww, Pw, Uw, Fw, fo)
          },
          Ix: ww => {
            var Pw, Uw, Fw;
            return null !== (Pw = null === (Uw = QK) || void 0 === Uw || null === (Fw = Uw.Ix) || void 0 === Fw ? void 0 : Fw.call(Uw, ww)) && void 0 !== Pw ? Pw : -1
          }
        })
      } catch (uw) {
        console.error(`${rp} the frame telemetry didn't start`, uw)
      }
    }

    function Oe(ww, Pw) {
      try {
        var Uw, Fw, Dw;
        const uw = KK && null !== (Uw = null === (Fw = Ao) || void 0 === Fw || null === (Dw = Fw.lastHeader) || void 0 === Dw ? void 0 : Dw.renderPending) && void 0 !== Uw ? Uw : 0;
        (0, eu.h)(Pw, ww, ce() && !(null !== kj), uw)
      } catch (uw) {
        (0, eu.A)(), console.error(`${rp} the quality steps stopped`, uw)
      }
    }

    function ce() {
      return null !== iL && TK === iL && !pt
    }

    function Te(ww) {
      const Pw = lK;
      lK = null;
      try {
        null === Pw || void 0 === Pw || Pw.stop()
      } catch {}
      console.error(`${rp} the frame telemetry threw: it stops`, ww)
    }

    function Je(ww) {
      var Pw, Uw, Fw, Dw;
      if ((0, Sj.c)().fire(ww), "message" === ww.type) {
        if (HL++, ww.Uj === FF.Hc.ERROR && null !== xL) {
          var uw;
          const {
            text: Pw,
            dropsCache: Uw
          } = (0, LP.l)((new TextDecoder).decode(ww.payload));
          jK ||= Uw, (null === (uw = PK) || void 0 === uw ? void 0 : uw.conn) === ww.conn && (pK = Pw)
        } else if (ww.Uj === DF.xc.ResumeComplete) {
          var jw;
          IL = ww.conn, ww.conn === rL && (rL = 0, JL = VL.has(ww.conn) ? 0 : ww.conn), null === (jw = cL) || void 0 === jw || jw.resume.onResumeComplete(ww.conn)
        }
        return
      }
      ww.phase === FF.C.Left ? qL = ww.conn : ww.phase === FF.C.Activated && (null === (Pw = PK) || void 0 === Pw ? void 0 : Pw.conn) === ww.conn ? PK.activated = !0 : ww.phase === FF.C.Resumed ? function(ww) {
        var Pw, Uw;
        XL = ww;
        const Fw = cL;
        if (null === Fw || 0 === Fw.heldConn || (null === (Pw = vo) || void 0 === Pw ? void 0 : Pw.conn) !== ww || !vo.resume || null === OL) return;
        console.info(`${rp} the game resumed on conn ${ww}, waiting for its InitialInfo`);
        const Dw = Fw.heldConn;
        Fw.heldConn = 0, vo.resume = !1, OL.conn = ww, (null === (Uw = yL) || void 0 === Uw ? void 0 : Uw.conn) === Dw && (yL = {
          conn: ww,
          info: yL.info
        }), PU.b.apply({
          shopInfo: null,
          _shopVersion: RP.d
        })
      }(ww.conn) : ww.phase === FF.C.Held ? function(ww) {
        var Pw;
        const Uw = cL,
          Fw = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.pendingHold) && void 0 !== Pw ? Pw : null;
        if (null !== Uw && null !== Fw && Fw.conn === ww) return Uw.pendingHold = null, Uw.heldConn = ww, XL = 0, console.warn(`${rp} the core holds the game, reconnecting`), void Uw.resume.onDropped(Fw.token);
        if (ww === XL) {
          XL = 0;
          const Pw = Ao;
          null === Pw || Pw.isStopped || (console.info(`${rp} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), se(Pw, "close", ww))
        }
      }(ww.conn) : ww.phase === FF.C.Closed && (null === (Uw = cL) || void 0 === Uw || null === (Fw = Uw.pendingHold) || void 0 === Fw ? void 0 : Fw.conn) === ww.conn && (cL.heldConn === ww.conn ? function(ww) {
        const Pw = ww.heldConn,
          Uw = ww.dropCode;
        Ee(ww, "refused"), console.info(`${rp} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          ee(Pw, !1), Xt(Pw, Uw, "", !0)
        }))
      }(cL) : cL.pendingHold = null), ww.phase !== FF.C.Held && ww.phase !== FF.C.Left && ww.phase !== FF.C.Closed || (VL.add(ww.conn), ww.conn === JL && (JL = 0));
      const pw = Object.keys(FF.C).find((Pw => FF.C[Pw] === ww.phase)),
        ow = 0 === ww.code ? "" : ` (code ${ww.code})`;
      console.info(`${rp} conn ${ww.conn}: ${null!==pw&&void 0!==pw?pw:ww.phase}${ow}, ${HL} raw messages so far`), (null === (Dw = iL) || void 0 === Dw ? void 0 : Dw.conn) !== ww.conn || ww.phase !== FF.C.Left && ww.phase !== FF.C.Closed || vt(null), CL !== ww.conn || ww.phase !== FF.C.Left && ww.phase !== FF.C.Closed || (CL = null, null === iL && null === xL && ej.c.setGame(void 0));
      for (const Kw of [...LK]) try {
        Kw(ww.conn, ww.phase, ww.code)
      } catch (Lw) {
        (0, uF.o)(Lw, `${rp} a connection listener threw`)
      }
    }
    const Ve = 9e4,
      re = 1e3;

    function Ie() {
      (0, mj.w)(), wt.forget(), null === iL && null === xL || (0, uD.c)(), queueMicrotask((() => {
        Me(), (0, cF.flushCrashReports)(aP.c).then(aP.h, aP.h)
      }))
    }

    function Xe() {
      const ww = Ao;
      null === ww || ww.isStopped || null === vo || lL || !ww.hasPendingCommands() || be(ww, !1, "budget")
    }

    function Ne(ww) {
      var Pw;
      const Uw = iL;
      ww.persisted || null === Uw || (null === (Pw = vo) || void 0 === Pw ? void 0 : Pw.conn) !== Uw.conn || vo.left || Uw.leave()
    }

    function be(ww, Pw, Fw) {
      let Dw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const jw = lL;
      lL = !0;
      try {
        const pw = ww.rings.net.cursor >= Fo;
        pw && "all" !== Fw && !document.hidden && fQ("backlog", `a shown tab's net-in is ${ww.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ww, Pw, Fw, Dw, uw, jw) {
          var pw, ow, Lw, Kw, tw;
          if (pt) return !1;
          const ew = performance.now();
          if (yQ(ww, PQ), pt || ww.isStopped) return !1;
          nQ() && QL("modelsIn");
          Qe(), ZL = performance.now();
          const Qw = ZL;
          qL = null, ML = !1, (0, bw.G)(), null === (pw = No) || void 0 === pw || pw.beforeFrame(), Hu(ZL, ww), (0, bw.y)(ZL, UQ), AL = !0;
          const hw = Pw && WQ();
          null !== Bo && qU.d.beforeFrame(Bo, ZL);
          let Zw;
          try {
            Zw = ww.frame(ZL, hw, Fw)
          } finally {
            AL = !1
          }
          if (!Zw) return !1;
          const Ww = ww.lastFrameKind;
          null === (ow = HK) || void 0 === ow || ow.frame(ww, Ww, {
            enteredMs: ew,
            coreStartMs: Qw,
            raf: uw,
            nested: jw,
            skippedAnimationFrames: dL
          }), jw || (dL = 0);
          sK.observe(null !== (Lw = null === (Kw = ww.lastHeader) || void 0 === Kw ? void 0 : Kw.chunksCancelled) && void 0 !== Lw ? Lw : 0);
          const nw = (0, aU.e)(Ww);
          (function(ww) {
            null !== np && np.afterFrame(performance.now(), ww)
          })(nw), null === (tw = qK) || void 0 === tw || tw.frame(ww, ZL), Pw && (rK = nw);
          nw && ((0, EU.d)(ZL), CK.frame(ZL), XK.end());
          if (null !== lK) try {
            lK.frameRan(ww, ZL, performance.now(), Ww)
          } catch (aw) {
            Te(aw)
          }
          "drawn" === Ww && gQ() && function() {
            for (const ww of [...Hj]) ww()
          }();
          ww.forEachNetOut(sQ);
          const sw = vo;
          null !== qL && (null === sw || void 0 === sw ? void 0 : sw.conn) === qL && aQ(sw, tP.m);
          ZQ(ww), JK.watching && function(ww) {
            const Pw = JK.frame(TK, ww.headerWord(DF.J.LoadSteps));
            if (null === Pw) return;
            setTimeout((() => {
              iL === Pw && TK !== Pw && (0, Ew.B)()
            }), 0)
          }(ww);
          (function(ww) {
            const Pw = 0 !== (ww.headerWord(DF.J.LoadSteps) & DF.X.JoinPreload);
            Pw !== vL && (vL = Pw, (0, cF.setCrashAdPreload)(Pw), (0, XF.V)())
          })(ww), Pw && (! function(ww) {
            var Pw, Fw, Dw, uw, jw;
            if (null === iL || !WQ()) return;
            const pw = ww.headerWord(DF.J.LoadSteps);
            null === vK || TK === iL && !vK.frame(ZL, 0 !== (pw & DF._.TerrainDrawn)) || (vK = null);
            if (0 === (pw & DF.X.PlayerBound)) return;
            const ow = ww.lastHeader,
              Lw = !KK || 0 === (null === ow || void 0 === ow ? void 0 : ow.renderPending);
            !YK && Lw && (YK = !0, performance.mark(Po));
            if (TK === iL) return;
            const Kw = null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.firstView) && void 0 !== Pw ? Pw : FF.W.NotYet;
            if (KK && Kw === FF.W.NotYet) return void(0, tD.r)();
            if (zK && (!0 !== (null === (Fw = (0, wP.k)()) || void 0 === Fw ? void 0 : Fw.isSessionLive) || !Lw)) return;
            var tw;
            TK = iL, XK.shown(), (0, Ej.e)().view(), KK && null !== OL && (0, Su.g)(OL.game, null !== (tw = ww.firstViewTerrainCodes()) && void 0 !== tw ? tw : []);
            const ew = iL;
            if (setTimeout((() => {
                if (iL === ew) {
                  const ww = performance.now();
                  (0, tD.o)((() => {
                    iL === ew && (0, Ew.z)(ww)
                  }))
                }
              }), 0), null === (Dw = oL) || void 0 === Dw || Dw.playable(), function() {
                clearTimeout(Go), Go = setTimeout((() => {
                  ce() && cQ((ww => {
                    let {
                      prefetchWorldgenWorker: Pw
                    } = ww;
                    Pw()
                  }))
                }), eo)
              }(), CU(ew, TQ), zK) return;
            zK = !0, yK.done(), CK.shown(), performance.mark(Gj.c), null === (uw = qK) || void 0 === uw || uw.view(), ep((() => PL)), (0, kD.l)("render") && Promise.all([Uw.e(110), Uw.e(69)]).then((() => Uw(7568))).then((ww => {
              let {
                renderDebugPlayable: Pw
              } = ww;
              Pw()
            }), (ww => {
              console.warn("The render debug topic didn't load", ww)
            }));
            const Qw = Math.round(performance.now()),
              hw = ww.readViewQueuedPrograms();
            null !== hw && (0, Ew.O)("wasm_view_links", Qw, (0, gw.Wb)(hw));
            const Zw = null === GK || null === kK ? 0 : Math.max(0, kK - GK),
              Ww = null === GK ? null : Math.max(0, Qw - GK),
              nw = KK ? ww.readFirstViewWait(Zw, null !== Ww && void 0 !== Ww ? Ww : 0) : null;
            null !== nw && (0, Ew.N)(nw);
            let sw = null;
            if (KK && Kw !== FF.W.Drawn) {
              const Pw = Kw === FF.W.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Uw
                } = QQ(ww);
              if (console.warn(`${rp} playable at ${Qw} ms on the first view's ${Pw} backstop, ${Uw}: it wasn't drawn whole in time`), sw = {
                  backstop: Pw,
                  cause: Uw
                }, (0, Ew.O)("wasm_view_backstop", Qw, `${Pw}:${Uw}`), "long" === Pw) {
                var aw, Aw;
                const Pw = null !== (aw = null === (Aw = OL) || void 0 === Aw ? void 0 : Aw.game) && void 0 !== aw ? aw : "";
                vK = new jD.e((() => {
                  const {
                    cause: Uw,
                    census: Fw
                  } = QQ(ww);
                  (0, cF.reportFirstViewNoTerrain)(Pw, Uw, Fw, fo), (0, XP.v)("noTerrain")
                }))
              }
            } else console.info(`${rp} playable at ${Qw} ms${KK?"":" (no renderer)"}`);
            null === (jw = HK) || void 0 === jw || jw.playable({
              at: Qw,
              sinceBoundMs: Ww,
              rendererBound: KK,
              shownBy: sw
            }), setTimeout(gK, 0), (0, jU.f)().catch((ww => {
              console.error(`${rp} item sprites didn't load, so item particles show the missing texture`, ww)
            })), Uj.d.warm()
          }(ww), nw && null !== iL && 0 !== (ww.headerWord(DF.J.LoadSteps) & DF._.MeshLanded) && (VK = iL), (0, Fj.l)(null !== iL && VK === iL && TK !== iL), (0, Fj.m)(null !== iL), (0, Fj.q)(null !== iL && TK === iL));
          (0, sF.G)(ww, {
            worldgen: yo,
            mesh: To
          }),
          function(ww) {
            ww.forEachEvent(Mu);
            for (const Pw of qu) try {
              (0, au.e)(Pw)
            } catch (aw) {
              if ((0, uF.i)(aw)) {
                ww.crashOn(sF.h, aw);
                break
              }
              console.error(`${lu} an input action listener threw`, aw)
            }
            qu.length = 0
          }(ww), Dw && (0, sU.b)();
          return !ww.isStopped
        }(ww, Pw, "all" === Fw || pw, Dw, "animationFrame" === uw && !jw, jw)
      } finally {
        lL = jw, jw || (WL = performance.now(), xt())
      }
    }

    function wQ(ww) {
      console.error(`${rp} a frame-start listener threw`, ww)
    }

    function PQ() {
      var ww, Pw, Uw, Fw;
      null === (ww = wL) || void 0 === ww || ww.drain(ho, Eo), null === (Pw = uL) || void 0 === Pw || Pw.drain(ho), null === (Uw = jL) || void 0 === Uw || Uw.drain(performance.now()), ZK(ho), null === (Fw = FL) || void 0 === Fw || Fw.drain()
    }

    function UQ(ww) {
      console.error(`${rp} a before-frame listener threw`, ww)
    }

    function FQ(ww) {
      var Pw, Uw;
      const Fw = Ao;
      if (null === Fw) return;
      if (pQ()) return void CK.shown();
      const Dw = CK.end(ww, performance.now());
      if (null === Dw) return;
      const {
        cause: uw,
        census: jw,
        loadSteps: pw
      } = QQ(Fw), ow = {
        cause: uw,
        bound: 0 !== (pw & DF.X.PlayerBound),
        preload: 0 !== (pw & DF.X.JoinPreload),
        startupLoaded: WQ(),
        renderPending: null !== (Pw = null === (Uw = Fw.lastHeader) || void 0 === Uw ? void 0 : Uw.renderPending) && void 0 !== Pw ? Pw : 0,
        wait: Fw.readFirstViewWait(0, 0),
        canvasEmpty: null !== AK && (0, pD.f)(AK.element, AK.canvas)
      };
      ow.bound && null === ow.wait && console.warn(`${rp} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, cF.reportFirstViewUnshown)(cK, Dw, ow, jw, fo), "hidden" !== ww && "pagehide" !== ww || (0, cF.flushCrashReports)(aP.c)
    }

    function DQ() {
      document.hidden ? (IK = !0, FQ(jQ())) : CK.pageShown(performance.now())
    }

    function uQ() {
      FQ(document.hidden ? jQ() : "pagehide")
    }

    function jQ() {
      return (0, lF.c)(performance.now()) ? "ad" : "hidden"
    }

    function pQ() {
      var ww;
      return !0 === (null === (ww = Ao) || void 0 === ww ? void 0 : ww.isStopped) || pt || (0, mj.e)()
    }

    function oQ() {
      var ww, Pw, Uw;
      return null !== (ww = null !== (Pw = null === (Uw = OL) || void 0 === Uw ? void 0 : Uw.game) && void 0 !== Pw ? Pw : GL) && void 0 !== ww ? ww : ""
    }

    function LQ() {
      RK || (RK = !0, yK.start(performance.now(), document.hidden, zo && null !== Ao ? "core_ready" : "boot") && (OK = !0, document.addEventListener("visibilitychange", tQ), window.addEventListener("pagehide", eQ), Pt && (ow.l.subscribe("leftPlayPage", (() => {
        KQ("left")
      })), ow.l.subscribe("joinFailed", (() => {
        yK.done()
      }))), (0, cF.warmCrashCounts)()))
    }

    function KQ(ww) {
      var Pw, Uw;
      if (pQ() || "left" !== ww && Pt && !(0, AF.c)(window.location.pathname)) return void yK.done();
      const Fw = performance.now(),
        Dw = yK.end(ww, Fw);
      if (null === Dw) return;
      const uw = null !== (Pw = null === (Uw = (0, ew.d)()) || void 0 === Uw ? void 0 : Uw.endedAt) && void 0 !== Pw ? Pw : null,
        jw = (0, ew.h)() ? "showing" : null !== uw && uw >= Fw - Dw.waitedMs ? "shown" : "none";
      (0, cF.reportBootUnshown)(oQ(), Dw, {
        matchmaking: (0, FU.e)(),
        pack: (0, Zw.b)(),
        videoAd: jw
      }, fo), "hidden" !== ww && "pagehide" !== ww || (0, cF.flushCrashReports)(aP.c)
    }

    function tQ() {
      document.hidden ? KQ("hidden") : yK.pageShown(performance.now())
    }

    function eQ() {
      KQ(document.hidden ? "hidden" : "pagehide")
    }

    function QQ(ww) {
      const Pw = (0, wP.k)(),
        Uw = (0, wP.u)(),
        Fw = null === Pw || null === Uw ? null : Uw.readDrawCensus(Pw.api),
        Dw = ww.headerWord(DF.J.LoadSteps);
      return {
        cause: (0, jD.o)(Dw, Fw),
        census: Fw,
        loadSteps: Dw
      }
    }
    const hQ = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function EQ(ww) {
      return Object.entries(hQ).filter((Pw => {
        let [Uw] = Pw;
        return 0 !== (ww & DF._[Uw])
      })).map((ww => {
        let [, Pw] = ww;
        return Pw
      }))
    }

    function ZQ(ww) {
      var Pw;
      if (zK) return void
      function(ww) {
        var Pw;
        const Uw = !0 === (null === (Pw = PK) || void 0 === Pw ? void 0 : Pw.activated) ? PK.join : null,
          Fw = iK.take(ww.headerWord(DF.J.LoadSteps), {
            activated: Uw,
            joining: xL,
            joined: null !== iL
          });
        if (0 === Fw) return;
        const Dw = performance.now();
        for (const uw of EQ(Fw))(0, Ew.G)(uw, Dw)
      }(ww);
      if (null === kK && WQ() && (kK = performance.now()), null === iL || 0 === (ww.headerWord(DF.J.LoadSteps) & DF.X.PlayerBound) ? GK = null : GK ??= performance.now(), null === xL && null === iL) return;
      null === kK || xK || (xK = !0, (0, Ew.O)("wasm_startup_loaded", kK));
      let Uw = 0;
      null !== iL ? Uw = -1 : !0 === (null === (Pw = PK) || void 0 === Pw ? void 0 : Pw.activated) && (Uw = ~DF._.TerrainDrawn);
      const Fw = ww.headerWord(DF.J.LoadSteps) & Uw & ~SK;
      if (0 === Fw) return;
      SK |= Fw;
      const Dw = performance.now();
      0 !== (Fw & DF._.PlayerChunk) && (yK.done(), CK.playerChunk(Dw, document.hidden), cK = oQ(), (0, cF.warmCrashCounts)());
      for (const uw of EQ(Fw))(0, Ew.O)(uw, Dw)
    }

    function gQ() {
      return KK && WQ()
    }

    function WQ() {
      return pL && nQ()
    }

    function nQ() {
      return null === wL || wL.startupDone
    }

    function sQ(ww, Pw) {
      const Uw = vo;
      (null === Uw || void 0 === Uw ? void 0 : Uw.conn) === ww ? aQ(Uw, Pw) : BL++
    }

    function aQ(ww, Pw) {
      const {
        ws: Uw
      } = ww;
      return Uw.readyState === WebSocket.OPEN ? (Uw.send(Pw), !0) : Uw.readyState === WebSocket.CONNECTING && ww.pendingBytes + Pw.byteLength <= oo ? (ww.pending.push(Pw.slice()), ww.pendingBytes += Pw.byteLength, !0) : (BL++, !1)
    }

    function AQ() {
      return null !== iL && gQ()
    }

    function lQ() {
      var ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw, Ww;
      pt = !0, NK.stop(), XK.end(), (0, hp.endLookDebugTake)(), np = null, he(), (0, bw.E)().unlockPointer(), (0, bw.A)(null), null === (ww = bo) || void 0 === ww || ww(), bo = null, null === (Pw = (0, wP.u)()) || void 0 === Pw || Pw.followCursorAim(null), (0, sU.D)(), (0, wP.h)(), mo.stop(), null === (Uw = mK) || void 0 === Uw || Uw(), mK = null, null === (Fw = fK) || void 0 === Fw || Fw(), fK = null, null === (Dw = BK) || void 0 === Dw || Dw(), BK = null, (0, Ej.k)(), Lp(null), null === (uw = lK) || void 0 === uw || uw.stop(), lK = null, null === (jw = dK) || void 0 === jw || jw.stop(), dK = null, (0, eD.h)(null), null === (pw = Co) || void 0 === pw || pw(), Co = null, null === (ow = yo) || void 0 === ow || ow.stop(), yo = null, null === (Lw = To) || void 0 === Lw || Lw.stop(), To = null, null !== (Kw = qo) && void 0 !== Kw && null !== (tw = Kw.textures) && void 0 !== tw && tw.assets && (0, Lj.g)(null), null === (ew = qo) || void 0 === ew || ew.stop(), qo = null, Mo = null;
      const nw = Jo;
      Jo = null, nw && (nw.stop(), vQ(nw)), null === (Qw = uL) || void 0 === Qw || Qw.dispose(), uL = null, null === (hw = jL) || void 0 === hw || hw.dispose(), jL = null, wL = null, null === (Ew = UL) || void 0 === Ew || Ew(), UL = null, null === (Zw = Xo) || void 0 === Zw || Zw(), Xo = null, null !== aL && (clearTimeout(aL), aL = null), null === (gw = No) || void 0 === gw || gw.stop(), No = null, zt(), ej.c.release(), pe();
      const sw = FL;
      FL = null;
      try {
        null === sw || void 0 === sw || sw.dispose()
      } catch (aw) {
        console.warn(`${rp} the sky's images didn't release`, aw)
      }(0, Dj.f)(null), null === (Ww = so) || void 0 === Ww || Ww.pagePreviews().endSession(null === (0, OP.p)())
    }

    function dQ(ww) {
      if (!(0, Lw.f)() || null !== et) return;
      let Pw = null,
        Uw = null,
        Fw = !1,
        Dw = !1;
      const uw = {
        cancel: () => {
          var ww;
          Fw = !0, Dw || (0, Ej.e)().releaseHeld(), null !== Pw && (clearTimeout(Pw), Pw = null), null === (ww = Uw) || void 0 === ww || ww(), Uw = null, et === uw && (et = null)
        }
      };
      et = uw;
      let jw = performance.now();
      const pw = () => {
          Pw = setTimeout(ow, 500)
        },
        ow = () => {
          var ow, Kw;
          if (Pw = null, Fw) return;
          const tw = (ew = function(ww) {
            var Pw, Uw;
            const Fw = Ao;
            return {
              on: (0, Lw.f)(),
              playPage: Pt,
              sessionLive: zo && null !== Fw && !Fw.isStopped && !pt && !tt,
              inGame: null !== iL || null !== xL || null !== PK,
              replay: ww,
              leaveShown: null !== DK || null !== cL,
              socketOpen: null !== vo && !vo.left,
              leaveUnwalked: ML || lL || AL,
              previewsOpen: null !== so && !so.pagePreviews().canDropInstance(),
              previewsStopped: null !== (Pw = null === (Uw = so) || void 0 === Uw ? void 0 : Uw.pagePreviews().isStopped) && void 0 !== Pw && Pw,
              loaderCan: (0, cP.d)()
            }
          }(ww())).on ? ew.playPage ? ew.sessionLive ? ew.inGame ? {
            reason: "inGame",
            wait: "never"
          } : ew.replay ? {
            reason: "replay",
            wait: "never"
          } : ew.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : ew.loaderCan ? ew.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : ew.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : ew.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : ew.previewsOpen ? {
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
          var ew;
          if (null === tw) return Dw = !0, uw.cancel(), void
          function() {
            var ww, Pw, Uw, Fw, Dw, uw, jw, pw;
            const ow = Ao;
            if (null === ow) return;
            const Lw = performance.now();
            let Kw = null;
            try {
              Kw = (0, OP.r)()
            } catch {
              Kw = null
            }
            const tw = null === Kw ? 0 : Kw.buffer.byteLength / 1048576;
            ow.retire(), lQ(), null === (ww = Kt) || void 0 === ww || ww(), Kt = null;
            const ew = null === (Pw = null === (Uw = so) || void 0 === Uw ? void 0 : Uw.pagePreviews().dropInstance()) || void 0 === Pw || Pw;
            null === (Fw = Lt) || void 0 === Fw || null === (Dw = Fw.__destroy_into_raw) || void 0 === Dw || Dw.call(Fw), Lt = null, Ao = null, Bo = null, ho = null, Eo = null, KK = !1, QK = null, (0, AU.g)(null), tK = null, AK = null, oL = null, pL = !1, dt.forgetInstance(), null === (uw = so) || void 0 === uw || uw.pageBuiltInAnimationPack().forgetInstance(), null === (jw = OU.wasmNetReady) || void 0 === jw || jw.call(OU, (() => 0)), delete window[Oj], Vo = null;
            const Qw = Dt;
            if (Dt = null, ut = null === Qw ? 0 : MU(Qw), null === (pw = Ft) || void 0 === pw || pw.remove(), Ft = null, !ew) return void me("the previews kept the page's renderer as the core recycled");
            try {
              var hw;
              null === (hw = Kw) || void 0 === hw || hw.grow(0)
            } catch (Ew) {
              console.warn(`${rp} the old core's memory would not detach its views`, Ew)
            }
            if ((0, Jj.h)(), !(0, cP.w)()) return void me("the loader kept the core's instance as it recycled");
            Kw = null, zo = !1, io = So(), pt = !1, tt = !0, Qt++, mo.resume(), (0, mj.d)(), globalThis.__bloxdCoreRecycles = Qt, console.info(`${rp} core recycled: ${tw.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Lw)} ms`)
          }();
          const Qw = null !== (ow = null === (Kw = so) || void 0 === Kw ? void 0 : Kw.pagePreviews()) && void 0 !== ow ? ow : null;
          if ("previews" !== tw.wait || null === Qw) return "poll" !== tw.wait || performance.now() - jw >= 15e3 ? (uw.cancel(), void console.info(`${rp} core kept: ${tw.reason}`)) : void pw();
          Uw = Qw.onIdle((() => {
            Uw = null, Fw || (jw = performance.now(), pw())
          }))
        };
      (0, Lw.e)().then((ww => {
        if (!Fw) {
          if (null !== ww) return uw.cancel(), void console.info(`${rp} core kept: ${ww}`);
          jw = performance.now(), pw()
        }
      }))
    }

    function HQ() {
      mo.freeSounds()
    }

    function qQ() {
      var ww;
      if (null === (ww = et) || void 0 === ww || ww.cancel(), !tt) return;
      tt = !1;
      const Pw = performance.now();
      At(ot, (() => {})), io.then((ww => {
        console.info(`${rp} core rebooted after recycle ${Qt}: ${null===ww?"failed":"running"} in ${Math.round(performance.now()-Pw)} ms`)
      }))
    }

    function MQ(ww, Pw) {
      var Uw, Fw;
      const Dw = null !== (Uw = null === (Fw = Jo) || void 0 === Fw ? void 0 : Fw.details()) && void 0 !== Uw ? Uw : {},
        uw = ww.site === Xp || ww.site === Np || ww.site === cF.RENDER_RELOAD_SITE || ww.site === bp ? ww.error instanceof WebAssembly.RuntimeError || ww.error instanceof QF.e : !(0, gF.A)(ww.error) && (0, sF.D)(ww);
      uw && ww.error instanceof Error && (0, OP.Q)(ww.error);
      const jw = uw || ww.site === sF.t ? (0, cF.readTrap)(ww.error) : null,
        pw = null !== jw && (0, pF.g)(jw.kind, jw.refusedBytes) ? jw.refusedBytes : 0,
        ow = (0, CF.p)(),
        Lw = null === Vo ? (0, bu.o)(function() {
          try {
            return (0, OP.r)().buffer.byteLength
          } catch {
            return 0
          }
        }(), pw, ow) : Vo.ceilingMayRefuse(pw, ow),
        Kw = pw > 0 && !Lw && fe() && !(0, mj.e)() ? (0, CF.q)() : void 0;
      var tw;
      if (lQ(), (0, mj.e)()) return wt.releaseNow(), console.warn(`${rp} the session stopped at ${ww.site} as the page reloads`, ww.error), void((0, gF.A)(ww.error) || (null === (tw = ww.header) || void 0 === tw ? void 0 : tw.lastError) === FF.H.CoreBusy || (0, cF.reportStoppedCore)(ww, Pw, jw, {
        memoryDetails: Dw,
        memoryStep: Kw
      }));
      (0, cF.showCrash)(ww, Pw, jw, {
        memoryDetails: Dw,
        memoryStep: Kw
      })
    }

    function mQ(ww) {
      var Pw, Uw;
      let {
        text: Fw,
        reload: Dw,
        stillBlocked: uw
      } = ww;
      if (jt) return;
      jt = !0, yK.done(), (0, XF.gb)(), null === (Pw = DK) || void 0 === Pw || Pw.abort(), DK = null, ej.c.release();
      const jw = Pt ? null !== (Uw = Fw.cancel) && void 0 !== Uw ? Uw : "general:back" : null;
      !async function(ww, Pw, Uw) {
        let Fw = ww;
        for (; await GP(Fw) && Pw;) {
          if (null === Uw || fU(!1) || fU(!0)) return void(0, aP.h)();
          Fw = Uw
        }
        Pt && (0, aP.d)("/")
      }({
        ...Fw,
        cancel: jw
      }, Dw, null === uw ? null : {
        ...uw,
        cancel: jw
      })
    }

    function fQ(ww, Pw) {
      const Uw = performance.now();
      return !(Uw - mL[ww] < Lo) && (mL[ww] = Uw, console.warn(`${rp} ${Pw}`), !0)
    }

    function BQ(ww) {
      const {
        input: Pw,
        net: Uw,
        worker: Fw
      } = ww.rings, Dw = ww.optionsDropped, uw = Pw.dropped + Dw + Uw.dropped + Fw.dropped + BL;
      uw !== fL && fQ("dropped", `${uw} records dropped so far (input ${Pw.dropped}, options ${Dw}, net ${Uw.dropped}, worker ${Fw.dropped}, net-out ${BL})`) && (fL = uw)
    }

    function zQ() {
      var ww, Pw;
      const Uw = (0, IF.d)();
      if (null === Uw) return null;
      const Fw = (0, hj.h)((0, DD.g)(Uw), (0, Ej.e)().distanceCeiling());
      return {
        ...Fw,
        horizontal: Math.min(Fw.horizontal, null !== (ww = null === (Pw = Jo) || void 0 === Pw ? void 0 : Pw.shedDistanceInUse()) && void 0 !== ww ? ww : 1 / 0)
      }
    }

    function YQ(ww) {
      var Pw;
      return (null === (Pw = Dt) || void 0 === Pw ? void 0 : Pw.surface) === ww
    }
    const SQ = new WeakSet;

    function iQ(ww) {
      var Pw, Uw;
      return {
        samples: KK ? aK : null,
        sunShadows: ww,
        renderDistance: null !== (Pw = null === (Uw = zQ()) || void 0 === Uw ? void 0 : Uw.horizontal) && void 0 !== Pw ? Pw : null
      }
    }

    function kQ(ww) {
      GL = ww, (0, XF.V)()
    }

    function xQ() {
      var ww, Pw, Uw;
      const Fw = zQ();
      return {
        ...null === (ww = Jo) || void 0 === ww ? void 0 : ww.pageKillSnapshot(),
        renderDistance: null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.horizontal) && void 0 !== Pw ? Pw : null,
        renderDistanceVertical: null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.vertical) && void 0 !== Uw ? Uw : null,
        chunkCap: ro,
        budgetBasis: Io,
        renderBackend: (0, mj.H)(),
        adPreload: vL,
        ...(0, Ej.e)().snapshot(),
        ...Qt > 0 && {
          coreRecycles: Qt
        },
        ...(0, NF.d)(GL)
      }
    }

    function GQ() {
      var ww, Pw, Uw, Fw;
      if (null === Jo) return tt ? function() {
        const ww = new bj.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => ut,
            jsHeapBytes: bj.j,
            jsHeapFloorBytes: (0, bj.i)((0, PD.b)())
          }),
          Pw = (0, OP.N)() ? (0, OP.r)().buffer.byteLength : 0;
        return ww.read(Pw), {
          wasmMainMiB: Math.round(Pw / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: Qt,
          ...ww.snapshot(),
          renderBackend: (0, mj.H)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Dw = null !== (ww = null === (Pw = AK) || void 0 === Pw ? void 0 : Pw.canvas) && void 0 !== ww ? ww : null;
      return {
        ...Jo.pageKillSnapshot(),
        renderBackend: (0, mj.H)(),
        canvasW: null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.width) && void 0 !== Uw ? Uw : null,
        canvasH: null !== (Fw = null === Dw || void 0 === Dw ? void 0 : Dw.height) && void 0 !== Fw ? Fw : null,
        canvasMP: null === Dw ? null : Math.round(Dw.width * Dw.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Dw ? null : aK,
        ...Qt > 0 && {
          coreRecycles: Qt
        }
      }
    }

    function vQ(ww) {
      var Pw;
      console.info(`${rp} wasm memory at the session's end`, ww.details());
      const {
        wasmMainMiB: Uw,
        wasmWorkersMiB: Fw,
        peakStoredChunks: Dw
      } = ww.pageKillSnapshot(), uw = navigator.deviceMemory;
      (0, Ww.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Uw,
        wasmWorkersMiB: Fw,
        peakStoredChunks: Dw
      }, {
        client: "wasm",
        renderBackend: null !== (Pw = (0, mj.H)()) && void 0 !== Pw ? Pw : "none",
        os: (0, bF.getOperatingSystem)(),
        deviceMemory: String(null !== uw && void 0 !== uw ? uw : "unreported")
      })
    }

    function CQ() {
      null !== Jo && (Jo.refreshStats(), vQ(Jo))
    }

    function yQ(ww, Pw) {
      if (!ww.isStopped) try {
        Pw()
      } catch (Uw) {
        ww.crash(sF.u, Uw)
      }
    }

    function RQ() {
      return Ro ??= Uw.e(101).then((() => Uw(56467))).catch((ww => {
        throw Ro = null, ww
      })), Ro
    }
    async function OQ() {
      const {
        createWorldgenWorker: ww,
        worldgenWorkerReady: Pw
      } = await RQ();
      return await Pw(), ww
    }

    function cQ(ww) {
      var Pw;
      null === (Pw = Ro) || void 0 === Pw || Pw.then(ww, (() => {}))
    }
    const TQ = {
      joined: () => iL,
      halted: () => pt
    };

    function JQ() {
      return performance.now() - Math.max(WL, nL) >= Ko
    }

    function VQ(ww) {
      const Pw = document.hidden || sL ? "all" : "budget";
      sL = !0;
      const Uw = be(ww, !1, Pw);
      var Fw;
      Uw && (BQ(ww), null === (Fw = Jo) || void 0 === Fw || Fw.afterFrame());
      return Uw
    }

    function rQ(ww) {
      ww.isStopped || 0 === ww.rings.net.cursor || JQ() && !VQ(ww) || ww.rings.net.cursor > 0 && performance.now() - nL >= Ko / 2 && function(ww) {
        aL ??= setTimeout((() => {
          aL = null, rQ(ww)
        }), Ko)
      }(ww)
    }

    function IQ(ww, Pw) {
      return async function(ww, Pw, Uw) {
        let {
          stop: Fw,
          stillWanted: Dw,
          beforeReload: uw
        } = Uw;
        const jw = await (0, Yu.l)(ww, {
          stillWanted: Dw,
          beforeReload: async () => {
            Fw(), await Promise.all([(0, cF.flushCrashReports)(aP.c), null === uw || void 0 === uw ? void 0 : uw()])
          },
          reload: aP.h
        });
        return jw || Pw(), jw
      }(ww, Pw, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: lQ
      })
    }
    let XQ = !1;

    function NQ() {
      return XQ = !0, async function(ww, Pw, Fw) {
        const {
          gamePackSource: Dw
        } = await Uw.e(162).then((() => Uw(44098)));
        await Ce.packStep(ww, ((Uw, uw) => Uw.packForGame(ww, Dw(Pw), uw, Fw)), Fw)
      }(...arguments)
    }

    function bQ(ww) {
      ! function(ww, Pw) {
        ww((ww => {
          null === ww || void 0 === ww || ww.subscribe((ww => {
            let {
              pack: Uw,
              gameSource: Fw
            } = ww;
            Pw(null === Fw || null === Uw ? null : {
              pack: Uw,
              source: "" === Fw ? null : Fw
            })
          }))
        }))
      }(xe, ww)
    }
    let wh = !1,
      Ph = null,
      Uh = !1,
      Fh = !1;

    function Dh() {
      var ww;
      wh || (wh = !0, kP = (ww, Pw) => (0, qP.A)(MP.i.get().getCurrentLanguageCode(), ww, Pw), st("play", nP), (0, Qw.r)(new gh), pw.gameBridge.attach(oP), Kh().catch((() => {})), (0, wP.w)((ww => {
        BP(ww.setTextHost)
      })), ww = ph, uK.add(ww), function(ww) {
        for (const Pw of tL) ww(Pw);
        eL.add(ww)
      }((ww => {
        jh(uh[ww])
      })))
    }
    const uh = {
      booted: uw.n.INITIALISE_NOA,
      texturesIn: uw.n.REGISTRATION,
      modelsIn: uw.n.SETUP_LIFEFORMS
    };

    function jh(ww) {
      ow.l.Kt("matchmakeAndPlayStepCompleted", {
        step: ww,
        totalSubSteps: 1
      })
    }

    function ph(ww) {
      if (!Uh) return;
      const {
        gameNameWithVariation: Pw,
        lobbyName: Uw
      } = (0, Qw.e)();
      if (ww.code === Fw.e.serverUpdating.code && !(0, Qw.m)()) return (new gh).leaveLive(), void Lh(Pw, Uw);
      Vw.e.leftGame(Pw, ww.code), ow.l.Kt("unwantedLeftGame", {
        reason: oh(ww),
        requiresRefresh: ww.requiresRefresh,
        canReconnect: null !== ww.reconnect,
        automaticallyReconnect: ww.reconnecting,
        canPlayAgain: ww.canPlayAgain,
        gameNameWithVariation: Pw,
        lobbyName: Uw,
        leaveCode: ww.code
      }), (new gh).leaveLive()
    }

    function oh(ww) {
      return null !== ww.reasonKey ? {
        translationKey: ww.reasonKey
      } : "gameOrPluginKick" === ww.name ? (0, vP.c)(ww.reason) : `You have disconnected from the server.\n${ww.reason}`
    }

    function Lh(ww, Pw) {
      var Fw;
      Fw = (0, Kw.E)(ww, Pw), Promise.resolve().then((() => Uw(2014))).then((ww => {
        let {
          navigatePreserveSearch: Pw
        } = ww;
        Pw(Fw)
      })).catch((ww => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ww), (0, aP.d)(Fw)
      }))
    }

    function Kh() {
      return Ph ??= Promise.all([Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(125), Uw.e(349), Uw.e(350), Uw.e(114), Uw.e(335), Uw.e(319), Uw.e(329), Uw.e(129), Uw.e(66)]).then((() => Uw(44025))).then((ww => {
        try {
          ww.attachPlayGameSources()
        } catch (Pw) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Pw),
            function(ww) {
              io.then((Pw => {
                null === Pw || Pw.isStopped || pt ? console.warn(`${rp} the play sources threw as they attached, after the client stopped`, ww) : MQ({
                  site: bp,
                  error: ww,
                  header: null
                }, fo)
              }))
            }(Pw), Pw
        }
      }), (ww => {
        throw Ph = null, new wP.e(ww)
      })), Ph
    }

    function th() {
      const ww = (0, KP.g)().catch((ww => {
        throw new wP.e(ww)
      }));
      return Promise.all([Kh(), ww]).then((() => {}))
    }
    async function eh(ww, Pw) {
      Dh(), XQ = !0, Uh = !0;
      let Uw = {
          place: ww.place,
          matchedAt: ww.matchedAt
        },
        jw = ww.place.gameNameWithVariation;
      const pw = (0, ew.h)();
      let ow = null;
      const Lw = await qt({
        matchmake: async () => {
          let Pw = Uw;
          if (Uw = null, null === Pw) {
            const Uw = await ww.rematch();
            if (Uw.isError()) throw ow = Uw.asError().forward(), new Error(Uw.asError().message);
            Pw = {
              place: Uw.getValue(),
              matchedAt: performance.now()
            }
          }
          jw = Pw.place.gameNameWithVariation, await (0, Zw.d)();
          return {
            target: await (0, QP.e)(ww.userContext, Pw.place, Ge(), pw),
            matchedAt: Pw.matchedAt,
            freshMs: QP.c
          }
        },
        pageReady: th,
        onFailure: (ww, Pw) => {
          null === ow && function(ww, Pw) {
            yK.done(), (0, cF.reportPageJoinFailure)(ww, fo, Pw)
          }(ww, {
            sinceJoinStartMs: Pw,
            game: jw
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ww.userContext.invalidateTrafficCode(),
        signal: Pw
      });
      switch (Lw.kind) {
        case "joined":
          if (pw) {
            setTimeout((() => {
              Cw.ready()
            }), 0);
            const {
              game: ww
            } = Lw;
            (0, ew.v)((() => {
              ww.endJoinAd() && ((0, Ew.F)(), Cw.adEnded())
            }))
          }
          return Fh || (Fh = !0, Tw.h.setItem(Rw.Vb, Tw.h.getItem(Rw.Vb) + 1), (0, Ow.is99NightsCrazyGamesBundle)() && Tw.h.setItem(Rw.Sb, Tw.h.getItem(Rw.Sb) + 1)), Uh ? (jh(uw.n.CONNECT_TO_GAME_SERVER), jh(uw.n.SHADER_PACK), function() {
            var ww, Pw;
            return null !== (ww = null === (Pw = oL) || void 0 === Pw ? void 0 : Pw.runsInJoinedGame()) && void 0 !== ww && ww
          }() && (0, yw.reportShaderPackSession)(ww.userContext, jw).catch((ww => {
            console.error("Failed to report the shader pack session", ww)
          })), function() {
            const ww = function() {
              var ww, Pw;
              return null !== (ww = null === (Pw = oL) || void 0 === Pw ? void 0 : Pw.couldntRunInJoinedGame()) && void 0 !== ww ? ww : null
            }();
            null !== ww && (0, yw.reportShaderPackCouldntRun)(ww)
          }(), Dw.e.value(void 0)) : Zh("The server ended the game as it joined");
        case "failed":
          if (!Lw.reloading) {
            if (null !== ow) return ow;
            if ((Lw.error instanceof tP.o || Lw.error instanceof tP.d) && Lw.error.code === Fw.e.serverUpdating.code) {
              if (Pw.aborted) return Zh("Left the game while it loaded");
              const {
                gameNameWithVariation: ww,
                lobbyName: Uw
              } = (0, Qw.e)();
              return Lh(ww, Uw), Zh("The server is updating")
            }
            return Lw.error instanceof sP.d ? Dw.e.errorWithCode(Lw.error.messageKey, uw.n.SHADER_PACK, {
              severity: "medium"
            }) : Dw.e.errorWithCode(function(ww) {
              if (ww instanceof tP.x || ww instanceof Xw.g) return ww.message;
              if (Qh(ww)) return (0, LP.i)(ww.code, ww.serverText);
              return LP.c
            }(Lw.error), uw.n.CONNECT_TO_GAME_SERVER, {
              error: hh(Lw.error) ? Lw.error : void 0,
              severity: Eh(Lw.error),
              gameServerUnreachable: (0, eP.b)(Lw.error),
              joinFailure: (0, eP.g)(Lw.error),
              rematch: (0, rw.e)(Lw.error),
              gameRefused: (0, Iw.b)(Lw.error)
            })
          }
          return Zh("Reloading into the new build");
        case "stopped":
          return Zh("The game client stopped, and shows why");
        case "bP":
          return Zh("Left the game while it loaded")
      }
    }

    function Qh(ww) {
      return ww instanceof tP.o || ww instanceof tP.d && "attach" !== ww.stage
    }

    function hh(ww) {
      return !(ww instanceof tP.x) && !Qh(ww) && void 0 === (0, eP.b)(ww)
    }

    function Eh(ww) {
      return Qh(ww) ? ww instanceof tP.d && (0, LP.e)(ww.code).requiresRefresh ? "medium" : "low" : hh(ww) || ww instanceof tP.x ? "medium" : "low"
    }

    function Zh(ww) {
      return Dw.e.errorWithCode(ww, uw.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        bP: !0
      })
    }
    class gh {
      leave(ww) {
        if ((0, Nw.c)()) {
          var Pw, Uw;
          if ((0, jw.d)()) return;
          (0, hw.b)(!0 === (null === (Pw = (0, Nw.m)()) || void 0 === Pw || null === (Uw = Pw.currentViewer) || void 0 === Uw ? void 0 : Uw.unsavedChanges), ww)
        } else this.leaveLive()
      }
      leaveLive() {
        var ww;
        XQ && (null === (ww = Ge()) || void 0 === ww || ww.endGamePack());
        if (!Uh) return;
        Uh = !1, (0, Jw.g)();
        try {
          var Pw;
          null === (Pw = (0, wP.u)()) || void 0 === Pw || Pw.clearWasmCameraScreen()
        } catch (Fw) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Fw)
        }
        const {
          gameNameWithVariation: Uw
        } = (0, Qw.e)();
        try {
          Rt((0, Lw.f)())
        } finally {
          (0, Qw.t)({
            websocketUrl: null
          }), ow.l.Kt("leaveGame", {
            gameNameWithVariation: Uw
          }), (0, tw.S)(), dQ(Nw.c)
        }
      }
      isReplay() {
        return (0, Nw.c)()
      }
    }
  },
  43910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      f: () => Fw,
      h: () => pw,
      i: () => jw
    });
    const Fw = 12e4,
      Dw = 3e4,
      uw = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ww => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ww), () => {
          document.removeEventListener("visibilitychange", ww)
        })
      };

    function jw(ww) {
      return `it sent no start within ${Math.round(ww)} ms`
    }
    class pw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uw;
        this.timeoutMs = ww, this.onTimeout = Pw, this.now = Uw, this.visibility = Fw, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Fw.listen((() => {
          this.onVisibility()
        })), Fw.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ww = this.step;
        return null === ww ? 0 : Math.min(this.now() - ww.at, ww.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ww = this.timeoutMs - this.counted;
        if (ww <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Pw = Math.min(ww, 5e3);
        this.step = {
          at: this.now(),
          ms: Pw
        }, this.arm(Pw, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ww, Pw) {
        this.timer = setTimeout((() => {
          this.timer = null, Pw()
        }), ww)
      }
    }
  },
  38255: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(958);

    function Dw(ww) {
      return [Math.max(Fw.h.maxChunkHorizAddDistance, ww[0]), Math.max(Fw.h.maxChunkVertAddDistance, ww[1])]
    }
  },
  43830: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = {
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
for (const ww in modules) Object.freeze(modules[ww]);