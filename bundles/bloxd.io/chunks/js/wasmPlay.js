export const id = 88;
export const ids = [88];
export const modules = {
  41953: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf,
      e: () => ef
    });
    const bf = "The world isn't loaded, so no blocks can be seen.",
      ef = "The world isn't loaded, so nothing in it can be seen."
  },
  40788: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      c: () => nf,
      g: () => zf,
      h: () => sf,
      j: () => df,
      l: () => af
    });
    var bf = If(77),
      ef = If(912);
    const Lf = {
      frame: ff => {
        const tf = requestAnimationFrame((() => {
          ff()
        }));
        return () => {
          cancelAnimationFrame(tf)
        }
      },
      afterFrame: ff => {
        const tf = setTimeout(ff, 0);
        return () => {
          clearTimeout(tf)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class nf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ef.e,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ff, this.page = tf, this.onHiddenMount = If, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1
      }
      request(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ff(), () => {}) : (tf ? this.waiting.unshift(ff) : this.waiting.push(ff), this.schedule(), () => {
          const tf = this.waiting.indexOf(ff);
          tf >= 0 && (this.waiting.splice(tf, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.mountWhile((() => !0))
      }
      finish(ff) {
        const tf = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ff() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(tf))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? tf() : this.page.afterFrame(tf)
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const tf = performance.now();
        for (; this.waiting.length > 0 && ff() && (this.mountNext(), !(performance.now() - tf >= 30)););
      }
      mountWhile(ff) {
        for (; this.waiting.length > 0 && ff();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ff => {
          this.cancelIdle = null, this.mountForTask((() => ff.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ff = this.waiting.shift(),
          tf = !this.shown,
          If = performance.now();
        try {
          ff()
        } finally {
          tf && this.onHiddenMount(performance.now() - If), this.settle()
        }
      }
      settle() {
        0 === this.waiting.length && this.stop()
      }
      stop() {
        var ff, tf, If;
        null === (ff = this.cancelIdle) || void 0 === ff || ff.call(this), this.cancelIdle = null, null === (tf = this.cancelFrame) || void 0 === tf || tf.call(this), this.cancelFrame = null, null === (If = this.cancelAfterFrame) || void 0 === If || If.call(this), this.cancelAfterFrame = null
      }
    }
    let Ef = null;

    function af(ff) {
      return Ef = ff, () => {
        Ef === ff && (Ef = null)
      }
    }

    function df() {
      var ff;
      null === (ff = Ef) || void 0 === ff || ff.hurry()
    }

    function sf(ff) {
      null !== Ef ? Ef.finish(ff) : ff()
    }
    const Df = (0, bf.createContext)(null);

    function zf(ff) {
      let {
        children: tf,
        first: If = !1
      } = ff;
      const ef = (0, bf.useContext)(Df),
        [Lf, nf] = (0, bf.useState)(null === ef);
      return (0, bf.useEffect)((() => {
        if (!Lf && null !== ef) return ef.request((() => {
          nf(!0)
        }), If)
      }), [If, Lf, ef]), Lf ? (0, bf.createElement)(bf.Fragment, null, tf) : null
    }
  },
  11335: (ff, tf, If) => {
    function bf(ff, tf) {
      return 0 === ff.length ? 0 : ff[Math.min(ff.length - 1, Math.floor(tf * ff.length))]
    }

    function ef(ff) {
      return ff.toFixed(1)
    }
    If.d(tf, {
      b: () => ef,
      c: () => bf
    })
  },
  37471: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    const bf = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ef = {
        ...bf,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Lf = {
        player: bf,
        store: ef,
        showcase: {
          ...ef,
          target: [0, 1.9, 0]
        }
      }
  },
  37222: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf
    });
    const bf = new Set(["chunkBorders"])
  },
  40610: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => bf
    });
    const bf = 3,
      ef = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37467: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      d: () => df
    });
    var bf = If(1903),
      ef = If(37471);

    function Lf(ff) {
      var tf;
      return {
        ...ef.e.store,
        yaw: ef.e.store.yaw + (null !== (tf = bf.b[ff].previewYaw) && void 0 !== tf ? tf : 0)
      }
    }

    function nf(ff, tf) {
      ff instanceof Promise ? ff.then(tf).catch((ff => {
        console.error("Couldn't open the preview", ff)
      })) : tf(ff)
    }
    class Ef {
      constructor(ff) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nf(ff, (ff => {
          this.closed ? ff.close() : (this.opened = ff, null !== this.size && ff.resize(this.size.width, this.size.height), null !== this.view && ff.show(this.view))
        }))
      }
      show(ff) {
        var tf;
        this.view = ff, null === (tf = this.opened) || void 0 === tf || tf.show(ff)
      }
      resize(ff, tf) {
        var If;
        this.size = {
          width: ff,
          height: tf
        }, null === (If = this.opened) || void 0 === If || If.resize(ff, tf)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    class af {
      constructor(ff) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ff).then((ff => ff.ready)), nf(ff, (ff => {
          if (this.closed) ff.close();
          else {
            this.opened = ff, null !== this.size && ff.resize(...this.size);
            for (const [tf, If] of this.cosmetics) ff.setCosmetic(tf, If);
            null !== this.armour && ff.setArmour(this.armour), this.still && ff.setStill(!0), this.parked && ff.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ff, tf;
        return null !== (ff = null === (tf = this.opened) || void 0 === tf ? void 0 : tf.isReady()) && void 0 !== ff && ff
      }
      setCosmetic(ff, tf) {
        var If;
        this.cosmetics.set(ff, tf), null === (If = this.opened) || void 0 === If || If.setCosmetic(ff, tf)
      }
      setNametag(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setNametag(ff)
      }
      playEmote(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.playEmote(ff)
      }
      setArmour(ff) {
        var tf;
        this.armour = ff, null === (tf = this.opened) || void 0 === tf || tf.setArmour(ff)
      }
      setParked(ff) {
        var tf;
        this.parked = ff, null === (tf = this.opened) || void 0 === tf || tf.setParked(ff)
      }
      setStill(ff) {
        var tf;
        this.still = ff, null === (tf = this.opened) || void 0 === tf || tf.setStill(ff)
      }
      setOrbit(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setOrbit(ff)
      }
      resetCamera() {
        var ff;
        null === (ff = this.opened) || void 0 === ff || ff.resetCamera()
      }
      async untilDrawn(ff) {
        var tf;
        await this.ready, await (null === (tf = this.opened) || void 0 === tf ? void 0 : tf.untilDrawn(ff))
      }
      resize() {
        for (var ff, tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        this.size = If, null === (ff = this.opened) || void 0 === ff || ff.resize(...If)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    const df = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ff) {
        this.host = ff
      }
      setDefaultHost(ff) {
        this.makeDefault = ff
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ff) {
        return new Ef(this.current().openMob(ff))
      }
      openPet(ff) {
        return new Ef(this.current().openPet(ff))
      }
      openMobLineup(ff) {
        return new Ef(this.current().openMobLineup(ff))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ff, tf) {
        return new af(this.current().openCharacter(ff, tf))
      }
    }
  },
  42028: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      reportShaderPackCouldntRun: () => Df,
      reportShaderPackFailedInGame: () => zf,
      reportShaderPackSession: () => uf
    });
    var bf = If(723),
      ef = If(861),
      Lf = If(1811),
      nf = If(2200),
      Ef = If(1827),
      af = If(40265),
      df = If(1198),
      sf = If(5163);

    function Df(ff) {
      (0, nf.reportClientError)("matchmake_failed", ff, bf.o[bf.o.SHADER_PACK])
    }

    function zf() {
      Df("shaderPack:failedToCompile"), sf.shaderPackPage.loadActive().then((async ff => {
        if (null !== ff && void 0 !== ff && ff.presetCopy) {
          const {
            turnOffFailedPreset: tf
          } = await If.e(170).then((() => If(8792)));
          await tf(ff.presetCopy)
        }
      })).catch((ff => {
        console.error("Failed to turn off the shader pack preset", ff)
      }))
    }
    async function uf(ff, tf) {
      var If;
      const bf = null === (If = await sf.shaderPackPage.preload()) || void 0 === If ? void 0 : If.listing,
        nf = (0, af.b)();
      bf && null !== nf && await Ef.d.reportShaderPackSession(ff, {
        packId: bf.packId,
        sourceHash: bf.sourceHash,
        game: (0, Lf.f)(tf, ef.C, "other"),
        playSessionId: nf,
        visitSessionId: (0, df.getVisitSessionId)()
      })
    }
  },
  11541: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      i: () => nf,
      k: () => Ef,
      l: () => Lf
    });
    let bf = Promise.resolve(),
      ef = !1;

    function Lf(ff) {
      bf = ff, ef = !1;
      const tf = () => {
        bf === ff && (ef = !1)
      };
      ff.then(tf, tf)
    }

    function nf() {
      return bf
    }

    function Ef() {
      ef = !0
    }

    function af() {
      return ef
    }
  },
  40272: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      f: () => Lf,
      h: () => Ef
    });
    let bf = 0;
    const ef = new Set;

    function Lf(ff) {
      bf++;
      const tf = () => {
        if (bf--, 0 === bf)
          for (const ff of [...ef]) ff()
      };
      return ff.then(tf, tf), ff
    }

    function nf() {
      return bf > 0
    }

    function Ef(ff) {
      return new Promise((tf => {
        let If = !1;
        const Lf = () => {
            If || (If = !0, clearTimeout(nf), ef.delete(Lf), setTimeout(tf, 0))
          },
          nf = setTimeout(Lf, ff);
        0 !== bf ? ef.add(Lf) : Lf()
      }))
    }
  },
  40257: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      h: () => Lf
    });
    const bf = 2;

    function ef(ff) {
      var tf;
      return !0 !== (null === ff || void 0 === ff ? void 0 : ff.saveData) && !/2g$/.test(null !== (tf = null === ff || void 0 === ff ? void 0 : ff.effectiveType) && void 0 !== tf ? tf : "")
    }

    function Lf() {
      return ef(navigator.connection)
    }

    function nf() {
      return ff = navigator.connection, tf = navigator.hardwareConcurrency, void 0 !== ff && ef(ff) && "cellular" !== ff.type && void 0 !== tf && tf > 0 && tf <= bf;
      var ff, tf
    }
  },
  42033: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      f: () => sf
    });
    var bf = If(876),
      ef = If(2298),
      Lf = If(1404),
      nf = If(11489);
    const Ef = [250, 500, 1e3, 2e3, 1250],
      af = 406;

    function df(ff) {
      if ("object" !== typeof ff || null === ff) return !1;
      const {
        code: tf,
        message: If
      } = ff, ef = bf.c.duplicateLobbyNameError;
      return (tf === ef.code || tf === af) && (If === ef.text || If === ef.text + bf.h)
    }
    async function sf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ef.c;
      for (let ef = 0;; ef++) {
        let nf;
        (0, Lf.s)(tf);
        try {
          return await ff()
        } catch (bf) {
          if (nf = Ef[ef], void 0 === nf || !df(bf)) throw bf
        }
        await If(nf, tf)
      }
    }
    const Df = new Set([bf.c.duplicateLobbyNameError.code, bf.c.lobbyCantBeCreated.code, bf.c.roomDisposedEarlyError.code, bf.c.roomDisposedLateError.code, bf.c.serverRoomLimitReached.code]);

    function zf(ff) {
      if (df(ff)) return !0;
      const tf = (0, nf.f)(ff);
      return "number" === typeof tf && Df.has(tf)
    }
  },
  11486: (ff, tf, If) => {
    If.d(tf, {
      e: () => df,
      f: () => af
    });
    var bf = If(452);

    function ef(ff) {
      if (!ff.startsWith("{")) return ff;
      let tf;
      try {
        tf = JSON.parse(ff)
      } catch {
        return ff
      }
      return function(ff) {
        if (null === (0, bf.Sd)(ff)) return !1;
        const {
          params: tf
        } = ff;
        return void 0 === tf || "object" === typeof tf && null !== tf && Object.values(tf).every((ff => "string" === typeof ff))
      }(tf) ? tf : ff
    }
    var Lf = If(1379),
      nf = If(1431);

    function Ef(ff) {
      return (0, Lf.w)(nf.f.get().getCurrentLanguageCode(), ff.translationKey, ff.params)
    }

    function af(ff) {
      const tf = ef(ff);
      return "string" === typeof tf ? tf : Ef(tf)
    }

    function df(ff) {
      const tf = ef(ff);
      return "string" === typeof tf ? tf : Ef({
        translationKey: "moderation:kicked",
        params: {
          reason: Ef(tf)
        }
      })
    }
  },
  40263: (ff, tf, If) => {
    If.d(tf, {
      b: () => kf,
      f: () => Kf
    });
    var bf = If(743),
      ef = If(125),
      Lf = If(1012),
      nf = If(736),
      Ef = If(3636),
      af = If(452),
      df = If(750),
      sf = If(2256),
      Df = If(1503),
      zf = If(6259),
      uf = If(99),
      Xf = If(799),
      of = If(2142),
      Cf = If(766),
      wf = If(40265),
      Uf = If(36),
      Jf = If(1198),
      rf = If(1014),
      Tf = If(39803),
      Of = If(1628);

    function kf() {
      var ff, tf;
      return [...null !== (ff = navigator.languages) && void 0 !== ff ? ff : [null !== (tf = navigator.language) && void 0 !== tf ? tf : "none"], "en-Gb"]
    }

    function Kf(ff, tf, If, Kf, lf) {
      const Bf = (0, bf.l)(tf) ? (0, bf.s)(tf) : null,
        Qf = ff.isLoggedIn() && void 0 !== (0, ef.c)(Lf.m, Xf.siteUsed) ? (0, rf.c)() : null,
        {
          review: Yf
        } = (0, Of.c)(),
        Af = {
          cookies: (0, of.getAllCookiesForGameNameWithVariation)(tf),
          isMobile: (0, uf.isMobile)(),
          isUsingCustomGameTexturePack: null !== Bf && lf(Bf),
          generalCookies: {
            joinDiscord: !!Uf.l.getItem("DiscordPressed"),
            newGo: zf.e,
            ...ff.getMetricsCookies(),
            trafficCode: Kf,
            compliance: uf.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, uf.getBrowserName)(),
            version: (0, uf.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, uf.getPlatformType)(),
            deviceType: (0, Cf.e)()
          },
          isLoggedIn: ff.isLoggedIn(),
          lobbyName: If,
          languages: kf(),
          version: nf.e,
          siteUsed: Xf.siteUsed,
          subsiteUsed: Xf.subsiteUsed,
          playSessionId: (0, wf.d)(tf),
          visitSessionId: (0, Jf.getVisitSessionId)(),
          clientReason: sf.n.reason,
          budgetBasis: (0, Tf.h)(),
          utcOffsetMinutes: (0, Ef.h)(),
          ...null !== Df.n && {
            diagClaim: Df.n.claimId
          },
          ...null !== Qf && {
            webGpuLoss: Qf
          },
          ...null !== Yf && {
            review: Yf
          }
        };
      return null !== Bf && (0, af.Jc)(Bf) ? (Af.lobbyName = (0, bf.i)(Bf, (0, bf.p)(tf), If), {
        roomName: `classic_${df.d}`,
        joinOptions: Af
      }) : {
        roomName: tf,
        joinOptions: Af
      }
    }
  },
  37255: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      g: () => ef
    });
    let bf = null;

    function ef() {
      bf = performance.now()
    }

    function Lf() {
      return bf
    }
  },
  37307: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      f: () => Lf,
      h: () => nf
    });
    var bf = If(37274);
    let ef = null;

    function Lf(ff) {
      ef = null === ff ? null : {
        ...ff
      }
    }

    function nf(ff) {
      return null === ef ? ff : {
        horizontal: Math.min(ff.horizontal, ef.horizontal),
        vertical: Math.min(ff.vertical, ef.vertical)
      }
    }

    function Ef(ff) {
      const [tf, If] = (0, bf.c)(ff);
      return null === ef ? [tf, If] : [Math.max(ff[0], Math.min(tf, ef.horizontal)), Math.max(ff[1], Math.min(If, ef.vertical))]
    }
  },
  42054: (ff, tf, If) => {
    If.d(tf, {
      A: () => Rf,
      B: () => Ff,
      E: () => mf,
      G: () => Sf,
      K: () => yf,
      M: () => Af,
      P: () => Mf,
      S: () => xf,
      U: () => jf,
      b: () => Wf,
      f: () => vf,
      g: () => Qf,
      h: () => qf,
      i: () => Yf,
      l: () => Bf,
      p: () => hf,
      s: () => Vf,
      w: () => Pf
    });
    var bf = If(1708),
      ef = If(28),
      Lf = If(1480),
      nf = If(3924),
      Ef = If(6974),
      af = If(6953),
      df = If(5762);
    let sf, Df = !1,
      zf = !1,
      uf = !1,
      Xf = !1;
    const of = 1300, Cf = 3e3;
    let wf = 0,
      Uf = !1,
      Jf = !1,
      rf = 0;
    const Tf = 2;
    let Of = !1,
      kf = !1;
    const Kf = new Set,
      lf = new Set;

    function Bf() {
      return Df
    }

    function Qf() {
      return Jf
    }

    function Yf() {
      return kf
    }

    function Af() {
      return (0, Lf.s)() && !kf
    }

    function Sf(ff) {
      let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ff !== kf) {
        kf = ff;
        for (const ff of [...lf]) ff(kf);
        tf && xf()
      }
    }

    function Vf(ff) {
      return lf.add(ff), () => {
        lf.delete(ff)
      }
    }

    function jf() {
      (0, Ef.h)(nf.x.Menu, (0, Lf.s)() ? 0 : nf.x.Menu)
    }

    function Rf() {
      Jf = !1, rf = 0, jf(), xf()
    }

    function Pf(ff) {
      return Kf.add(ff), () => {
        Kf.delete(ff)
      }
    }

    function yf(ff) {
      zf = !1, ff !== Df && (Df = ff, Xf = !1, clearTimeout(sf), uf = !Df && Of, Df ? (Uf = !1, Jf = !1, rf = 0) : Af() && !Of && (Jf = !0), Of = !1, Df && !Af() && pf(), Hf(), uf && xf())
    }

    function mf(ff) {
      ff !== Uf && (Uf = ff, ff || xf())
    }

    function hf() {
      zf = !1, Xf || !0 !== (0, df.l)() || (Xf = !0, clearTimeout(sf), sf = setTimeout(Nf, of))
    }

    function vf() {
      return (!zf || performance.now() - wf > Cf) && (zf = (0, af.B)().lockPointer(), wf = performance.now()), zf
    }

    function Nf() {
      Gf() && Zf() && vf()
    }

    function Gf() {
      return Af() && !Df && !Uf && !(0, bf.i)()
    }

    function Zf() {
      return uf && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, df.e)()
    }

    function xf() {
      Af() ? Gf() && !Jf && Zf() && vf() : Df && !Of && pf()
    }

    function Mf() {
      Jf ? (0, df.i)() ? gf() : rf = Tf : xf()
    }

    function Wf() {
      rf > 0 && 0 === --rf && gf()
    }

    function qf() {
      rf = 0
    }

    function gf() {
      Gf() && !0 === (0, df.l)() && vf()
    }

    function pf() {
      Of = !0, (0, af.B)().unlockPointer()
    }

    function Ff() {
      zf = !1, uf = !1, Xf = !1, clearTimeout(sf), Uf = !1, Jf = !1, rf = 0, Of = !1;
      const ff = Df;
      Df = !1, ff && Hf()
    }

    function Hf() {
      for (const ff of [...Kf]) ff(Df);
      ef.f.Os("pointerLockUpdate", Df)
    }
  },
  40924: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Ef,
      g: () => Df,
      i: () => df,
      m: () => nf,
      q: () => sf,
      s: () => af
    });
    let bf = null,
      ef = null,
      Lf = null;

    function nf(ff) {
      bf = ff
    }

    function Ef() {
      return bf
    }

    function af(ff) {
      ef = ff
    }

    function df() {
      return ef
    }

    function sf(ff) {
      Lf = ff
    }

    function Df() {
      return Lf
    }

    function zf() {
      var ff, tf;
      return !0 === (null === (ff = ef) || void 0 === ff || null === (tf = ff.currentViewer) || void 0 === tf ? void 0 : tf.inPlayback)
    }
  },
  6953: (ff, tf, If) => {
    If.d(tf, {
      A: () => nf,
      B: () => Ef,
      F: () => lf,
      e: () => Kf,
      f: () => rf,
      j: () => Sf,
      k: () => Af,
      l: () => wf,
      m: () => Of,
      p: () => Jf,
      q: () => Tf,
      t: () => Bf,
      v: () => Qf,
      w: () => Yf,
      x: () => Uf
    });
    var bf = If(6955);
    const ef = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Lf = ef;

    function nf(ff) {
      Lf = null !== ff && void 0 !== ff ? ff : ef
    }

    function Ef() {
      return Lf
    }
    const af = new Set,
      df = new Set;
    let sf = -1;
    const Df = new Set,
      zf = new Set;
    let uf = 0,
      Xf = 0;
    const of = new Set, Cf = new Set;

    function wf(ff) {
      return af.add(ff), () => {
        af.delete(ff)
      }
    }

    function Uf(ff, tf) {
      for (const bf of af) try {
        bf(ff)
      } catch (If) {
        tf(If)
      }
    }

    function Jf(ff) {
      return df.add(ff), () => {
        df.delete(ff)
      }
    }

    function rf(ff, tf) {
      const If = sf < 0 ? 0 : ff - sf;
      sf = ff;
      for (const ef of df) try {
        ef(If)
      } catch (bf) {
        tf(bf)
      }
    }

    function Tf(ff) {
      return Df.add(ff), () => {
        Df.delete(ff)
      }
    }

    function Of(ff) {
      return zf.add(ff), () => {
        zf.delete(ff)
      }
    }
    let kf = 0;

    function Kf(ff) {
      kf += ff
    }

    function lf() {
      const ff = kf;
      return kf = 0, ff
    }

    function Bf(ff) {
      return of.add(ff), () => {
        of.delete(ff)
      }
    }

    function Qf(ff) {
      return Cf.add(ff), () => {
        Cf.delete(ff)
      }
    }

    function Yf() {
      uf = 0, Xf = 0, sf = -1
    }

    function Af(ff, tf) {
      if ("paced" === ff) return Xf += tf, null;
      if ("drawn" !== ff && "skipped" !== ff) return null;
      const If = tf + Xf;
      return Xf = 0, If
    }

    function Sf(ff, tf, If, ef) {
      const Lf = (0, bf.k)(tf),
        nf = ff > 0 ? performance.now() : 0;
      for (let bf = 0; bf < ff; bf++)
        for (const ff of of) try {
          ff()
        } catch (Ef) {
          ef(Ef)
        }
      if (ff > 0 && Kf(performance.now() - nf), null !== If) {
        for (const ff of Df) try {
          ff(If)
        } catch (Ef) {
          ef(Ef)
        }
        uf += If
      }
      if ("drawn" === tf) {
        const ff = uf;
        uf = 0;
        for (const tf of zf) try {
          tf(ff)
        } catch (Ef) {
          ef(Ef)
        }
      }
      for (const bf of Cf) try {
        bf(ff, Lf)
      } catch (Ef) {
        ef(Ef)
      }
    }
  },
  41945: (ff, tf, If) => {
    If.d(tf, {
      b: () => af
    });
    var bf = If(41953),
      ef = If(40610);

    function Lf(ff) {
      return {
        current: () => ff,
        watch: () => () => {}
      }
    }

    function nf() {}
    const Ef = Object.freeze([0, 0, 0]),
      af = {
        states: {
          health: Lf({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Lf({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Lf({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Lf({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Lf({}),
          creativeVisibility: Lf({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Lf(null),
          heldItemAim: Lf({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Lf(!1),
          gliderBoostFuel: Lf(0),
          flight: Lf({
            canFly: !1,
            flying: !1
          }),
          crafting: Lf({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Lf({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Lf({}),
          fullInventory: Lf(!1),
          crosshairTarget: Lf({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Lf(!0),
          freeCamera: Lf({
            allowed: !1,
            movesFly: !1
          }),
          replay: Lf(null),
          replayEdits: Lf(null),
          replayRecorder: Lf(ef.c),
          replayVideoExporting: Lf(!1)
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
          selectHotbarSlot: nf,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: nf,
          setInventoryOpen: nf,
          changeIronChestPasskey: nf,
          dragReplayCamera: nf,
          applyTemporaryThirdPerson: nf,
          holdEmoteWheel: nf,
          recordFlyingMiddleText: nf,
          focusCrafting: nf,
          craftRecipe: () => ({
            dd: 0,
            zc: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: nf,
          setShopOpen: nf,
          buyShopItem: nf,
          saveBedwarsQuickBuy: nf,
          lobbyManage: nf,
          sendChatMessage: () => !1,
          ignorePlayer: nf,
          reportPlayer: nf,
          reportWorldCodeChat: nf,
          requestDiscordReportKey: nf,
          reportLobbyOrGame: nf,
          playEmote: nf,
          updateMyCosmetic: nf,
          writeOnBoard: nf,
          writeBook: nf,
          writeNameTag: nf,
          setCustomLobbyBlock: nf,
          openIronChest: nf,
          sendCodeCollab: nf,
          clickCodeBlock: nf,
          bindCustomButtonKeys: nf,
          pressCustomButton: nf,
          moveReplayFreecam: nf,
          holdReplayFreecamVertical: nf,
          respawn: nf,
          wakeUp: nf,
          requestLeaderboard: nf,
          completeTask: nf,
          setServerCookie: nf,
          achievementRequest: nf,
          answerUiRequest: nf,
          chooseRewardedAd: nf,
          setCameraZoom: nf,
          setFreeCameraMovesFly: nf,
          setBlockHighlight: nf,
          setCrosshairInteractPrompt: nf,
          setLookSensitivity: nf,
          replayAction: nf,
          setReplayPlaying: nf,
          seekReplay: nf,
          setReplayCameraMode: nf,
          syncReplayCameraMode: nf,
          setReplayCameraKeyframe: nf,
          moveReplayCameraKeyframe: nf,
          deleteReplayCameraKeyframes: nf,
          setReplayPlaybackMark: nf,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: nf,
          exportReplayVideo: nf,
          toggleRecording: nf,
          saveClip: nf,
          setRecorderPrefs: nf,
          setReplayViewerOpen: nf
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => bf.b,
          worldCodeAiGameState: () => bf.e
        },
        lookups: {
          localPos: () => Ef,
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
  6972: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      d: () => Lf,
      h: () => nf,
      i: () => bf,
      m: () => Ef
    });
    const bf = {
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
      ef = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Lf = {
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
      nf = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ef = [16]
  },
  41968: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      g: () => Lf,
      i: () => ef
    });
    let bf = null;

    function ef(ff) {
      bf = ff
    }

    function Lf(ff) {
      bf === ff && (bf = null)
    }

    function nf() {
      var ff;
      null === (ff = bf) || void 0 === ff || ff()
    }
  },
  41792: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf
    });
    var bf = If(3924),
      ef = If(3927);

    function Lf() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function nf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf;
      (0, ef.t)(bf.l.PointerLock, bf.m.Releasing, 0, 0, 0), ff()
    }
  },
  40475: (ff, tf, If) => {
    If.d(tf, {
      e: () => uf,
      g: () => zf,
      h: () => of,
      i: () => rf,
      m: () => Df
    });
    var bf = If(22),
      ef = If(3924),
      Lf = If(3927),
      nf = If(3936),
      Ef = If(4089),
      af = If(28);
    let df = !1;
    const sf = [0, 0];

    function Df(ff, tf) {
      if (df = 0 !== ff || 0 !== tf, (0, nf.c)() && df) return !1;
      const If = (0, Lf.t)(ef.l.Joystick, 0, ff, tf, 0);
      return If && (sf[0] = ff, sf[1] = tf), If
    }

    function zf() {
      return df
    }
    const uf = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Xf(ff) {
      return ff.classList.contains("TouchKeyHit") && Cf() ? null : ff.firstElementChild
    }

    function of(ff) {
      return ff.classList.contains("TouchKeyHit") && !ff.classList.contains("CanvasZone") ? {
        whole: !Cf(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: wf(Xf(ff))
      }
    }

    function Cf() {
      return document.documentElement.classList.contains(Ef.k)
    }

    function wf(ff) {
      return !(ff instanceof HTMLElement) || ff.offsetWidth <= 0 || ff.offsetHeight <= 0 ? null : {
        width: ff.offsetWidth,
        height: ff.offsetHeight
      }
    }

    function Uf(ff, tf) {
      const If = ff => Math.min(65535, Math.round(4 * ff));
      return (If(ff) | If(tf) << 16) >>> 0
    }

    function Jf(ff) {
      return {
        x: ff.left + ff.width / 2,
        y: ff.top + ff.height / 2,
        radius: Math.min(ff.width, ff.height) / 2
      }
    }
    const rf = new class {
      constructor(ff) {
        this.write = ff, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        tf ? this.elements.set(ff, {
          element: tf,
          hidden: If
        }) : this.elements.delete(ff), this.measureOne(ff)
      }
      measure() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ff.left, this.canvasTop = ff.top;
        for (const tf of this.elements.keys()) this.measureOne(tf)
      }
      hitZone(ff, tf) {
        let If = null,
          bf = 1;
        for (const ef of this.elements.keys()) {
          const Lf = this.shown(ef);
          if (!Lf) continue;
          const {
            rect: nf,
            element: Ef
          } = Lf, af = Jf(nf), df = Math.max(0, nf.width / 2 - af.radius), sf = Math.max(0, nf.height / 2 - af.radius), Df = Math.max(0, Math.abs(ff - af.x) - df), zf = Math.max(0, Math.abs(tf - af.y) - sf), uf = Ef.firstElementChild;
          let of = Math.hypot(Df, zf) / af.radius;
          const Cf = wf(Xf(Ef));
          Cf && (of = Math.min(of, Math.max(2 * Math.abs(ff - af.x) / Cf.width, 2 * Math.abs(tf - af.y) / Cf.height))), of < bf && (If = {
            code: ef,
            element: Ef,
            key: uf,
            ...af
          }, bf = of)
        }
        return If
      }
      measureOne(ff) {
        const tf = this.shown(ff);
        if (!tf) return void this.write(ef.l.TouchZone, ff, 0, 0, 0);
        const {
          rect: If,
          element: bf
        } = tf, Lf = Jf(If);
        this.write(ef.l.TouchZone, ff, Lf.x - this.canvasLeft, Lf.y - this.canvasTop, Uf(If.width, If.height));
        const nf = wf(Xf(bf));
        this.write(ef.l.TouchZone, 256 | ff, 0, 0, nf ? Uf(nf.width, nf.height) : 0)
      }
      shown(ff) {
        const tf = this.elements.get(ff),
          If = bf.c.get("worldPanelHud");
        if (!tf || tf.hidden || "none" === If) return null;
        const ef = tf.element.getBoundingClientRect();
        return ef.width <= 0 || ef.height <= 0 ? null : {
          rect: ef,
          element: tf.element
        }
      }
    }(Lf.t);
    (0, af.g)(Ef.i, (() => {
      rf.measure()
    }))
  },
  6974: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      g: () => nf,
      h: () => df
    });
    var bf = If(3924),
      ef = If(3927);
    const Lf = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function nf(ff) {
      return ff instanceof HTMLElement && (!!(ff.isContentEditable || ff instanceof HTMLTextAreaElement || ff instanceof HTMLSelectElement) || ff instanceof HTMLInputElement && !Lf.has(ff.type))
    }

    function Ef(ff) {
      let tf = null;
      const If = If => {
          const ef = nf(If);
          ef !== tf && (tf = ef, ff(bf.l.UiCapture, bf.x.Keyboard, 0, 0, ef ? bf.x.Keyboard : 0))
        },
        ef = ff => {
          If(ff.target)
        },
        Lf = ff => {
          If(ff.relatedTarget)
        },
        Ef = () => {
          If(document.activeElement)
        },
        af = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ef, af), document.addEventListener("focusout", Lf, af), document.addEventListener("keydown", Ef, af), If(document.activeElement), () => {
        document.removeEventListener("focusin", ef, af), document.removeEventListener("focusout", Lf, af), document.removeEventListener("keydown", Ef, af)
      }
    }
    const af = new Map;

    function df(ff, tf) {
      var If;
      let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      af.set(bf, (null !== (If = af.get(bf)) && void 0 !== If ? If : 0) & ~ff | tf & ff);
      let Lf = 0;
      for (const ef of af.values()) Lf |= ef;
      return (0, ef.x)(ff, Lf & ff)
    }
  },
  42038: (ff, tf, If) => {
    If.d(tf, {
      c: () => wf,
      e: () => Uf
    });
    var bf = If(42040),
      ef = If(2115),
      Lf = If(876),
      nf = If(2078),
      Ef = If(2250),
      af = If(1387),
      df = If(799),
      sf = If(1303);
    async function Df(ff, tf) {
      const {
        "3PSIDMCPP": If
      } = await (0, sf.postJsonWithMetricsCookiesAndJsonResponse)(`${af.clientSideServerUrls.indexUrl}/index/app-attestation`, tf, {
        retries: 0
      }, ff.getMetricsCookies());
      ff.setAppAttestedAuthJwt(If)
    }
    async function zf(ff) {
      if ("mobileAndroid" === df.siteUsed && await async function(ff) {
          try {
            return await Df(ff, {
              trafficCode: await ff.getTrafficCode()
            }), !0
          } catch (tf) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", tf), !1
          }
        }(ff)) return !0;
      try {
        const {
          token: tf
        } = await (0, Ef.c)();
        return await Df(ff, {
          appCheckToken: tf
        }), !0
      } catch (tf) {
        return tf instanceof ef.d && "failed" === tf.code ? (console.warn("The app couldn't get an App Check token:", tf), ff.markAppAttestationTried()) : console.error("Failed to attest the app:", tf), !1
      }
    }
    async function uf(ff, tf) {
      return function(ff) {
        return "object" === typeof ff && null !== ff && ff.code === Lf.c.VpnIp.code
      }(tf) && function(ff) {
        return nf.appBridge.supports("appCheck") && ff.isLoggedIn() && !ff.hasTriedAppAttestation()
      }(ff) && await zf(ff)
    }
    var Xf = If(40263),
      of = If(39740),
      Cf = If(39904);
    const wf = bf.c.timeForPlayerToConnect - 1e4;
    async function Uf(ff, tf, If, bf) {
      let ef;
      try {
        ef = await ff.getTrafficCode()
      } catch (sf) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", sf), new Cf.t(sf)
      }
      const {
        gameNameWithVariation: Lf,
        lobbyName: nf
      } = tf, Ef = () => {
        const tf = (0, Xf.f)(ff, Lf, nf, ef, (ff => {
          var tf;
          return null !== (tf = null === If || void 0 === If ? void 0 : If.isUsingCustomGameTexturePack(ff)) && void 0 !== tf && tf
        }));
        tf.joinOptions.wasmClient = !0;
        const Ef = (0, of.S)();
        return null !== Ef && (tf.joinOptions.renderBackend = Ef), tf.joinOptions.joinAdHold = bf, tf
      }, {
        roomName: af,
        joinOptions: df
      } = Ef();
      return {
        endpoint: tf.endpoint,
        roomName: af,
        joinOptions: df,
        session: {
          gameNameWithVariation: Lf,
          lobbyName: nf,
          playerDbId: ff.whamm
        },
        optionsAfterRefusal: async tf => await uf(ff, tf) ? Ef().joinOptions : null
      }
    }
  },
  7192: (ff, tf, If) => {
    function bf(ff, tf) {
      return nf(ff, tf)
    }

    function ef(ff, tf) {
      return nf(Lf(ff), Lf(tf))
    }

    function Lf(ff) {
      var tf, If, bf, ef, Lf;
      return {
        textureOverrides: null !== (tf = ff.textureOverrides) && void 0 !== tf ? tf : {},
        modelOverrides: null !== (If = ff.modelOverrides) && void 0 !== If ? If : {},
        skyBoxes: null !== (bf = ff.skyBoxes) && void 0 !== bf ? bf : {},
        customCss: null !== (ef = ff.customCss) && void 0 !== ef ? ef : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Lf = ff.animations) && void 0 !== Lf ? Lf : {}
      }
    }

    function nf(ff, tf) {
      if (ff === tf) return !0;
      if ("object" !== typeof ff || "object" !== typeof tf || null === ff || null === tf || Array.isArray(ff) !== Array.isArray(tf)) return !1;
      const If = ff,
        bf = tf,
        ef = Object.keys(If);
      return ef.length === Object.keys(bf).length && ef.every((ff => Object.prototype.hasOwnProperty.call(bf, ff) && nf(If[ff], bf[ff])))
    }
    If.d(tf, {
      e: () => ef,
      i: () => bf
    })
  },
  42085: (ff, tf, If) => {
    If.d(tf, {
      b: () => Of,
      f: () => rf,
      h: () => of,
      i: () => Xf
    });
    var bf = If(2298),
      ef = If(1404),
      Lf = If(42033),
      nf = If(8601),
      Ef = If(39915),
      af = If(39904);
    const df = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      sf = 3,
      Df = [500, 1500];

    function zf(ff) {
      const tf = new URL(ff);
      return {
        secure: "https:" === tf.protocol || "wss:" === tf.protocol,
        host: tf.host,
        pathname: tf.pathname.replace(/\/+$/, ""),
        search: tf.searchParams.toString()
      }
    }

    function uf(ff, tf, If) {
      const {
        secure: bf,
        host: ef,
        pathname: Lf,
        search: nf
      } = zf(ff);
      return `${bf?"https":"http"}://${ef}${Lf}/matchmake/${tf}/${encodeURIComponent(If)}${nf?`?${nf}`:""}`
    }

    function Xf(ff, tf) {
      var If;
      const bf = null !== (If = tf.protocol) && void 0 !== If ? If : "ws";
      if ("ws" !== bf) throw new Error(`seat reservation asks for the ${bf} transport`);
      const {
        secure: ef,
        host: Lf,
        pathname: nf,
        search: Ef
      } = zf(ff), af = new URLSearchParams(Ef);
      af.append("sessionId", tf.sessionId), tf.reconnectionToken && af.append("reconnectionToken", tf.reconnectionToken);
      return `${ef?"wss":"ws"}://${tf.room.publicAddress||`${Lf}${nf}`}/${tf.room.processId}/${tf.room.roomId}?${af.toString()}`
    }
    async function of(ff, tf, If) {
      var Ef;
      let df = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const zf = null !== (Ef = df.sleep) && void 0 !== Ef ? Ef : bf.c,
        Xf = new ef.b(df.signal),
        of = new nf.c((() => {
          (0, ef.j)(Xf.controller, new nf.d("seat"))
        })),
        {
          signal: Jf
        } = Xf;
      try {
        const bf = await (0, Lf.f)((() => async function(ff, tf, If, bf) {
          var Lf;
          const {
            signal: nf,
            sleep: Ef
          } = bf, df = uf(ff, "joinOrCreate", tf), zf = JSON.stringify(If);
          let Xf = null;
          for (let uf = 0; uf < sf; uf++) {
            var of;
            if (uf > 0) await Ef(null !== (of = Df[uf - 1]) && void 0 !== of ? of : 1500, nf);
            let ff;
            (0, ef.s)(nf);
            try {
              ff = await wf(df, zf, bf)
            } catch (Jf) {
              (0, ef.s)(nf), Xf = Cf(Jf);
              continue
            }
            const {
              response: tf,
              answer: If,
              refusal: Lf,
              lost: sf
            } = ff;
            if (null === sf) {
              if (null !== Lf) throw Uf(Lf, If);
              if (tf.ok && null !== If && kf(If)) return If;
              Xf = new af.r(`seat request answered HTTP ${tf.status}${null===If?" without JSON":" without a seat"}`, !1, void 0, tf.status)
            } else Xf = Cf(sf.error)
          }
          throw null !== (Lf = Xf) && void 0 !== Lf ? Lf : new af.r("seat request made no attempt", !1)
        }(ff, tf, If, {
          ...df,
          signal: Jf,
          sleep: zf
        })), Jf, zf);
        return of.answered(), bf
      } finally {
        of.stop(), Xf.unfollow()
      }
    }

    function Cf(ff) {
      return new af.r(ff instanceof Error ? ff.message : String(ff), !0, ff)
    }
    async function wf(ff, tf, If) {
      var bf;
      const {
        signal: Lf
      } = If, nf = null !== (bf = If.fetch) && void 0 !== bf ? bf : fetch, Ef = await nf(ff, {
        method: "POST",
        headers: {
          ...df,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: tf,
        credentials: "include",
        signal: Lf
      }), {
        answer: af,
        lost: sf
      } = await async function(ff) {
        try {
          const tf = await ff.json();
          return {
            answer: "object" === typeof tf && null !== tf ? tf : null,
            lost: null
          }
        } catch (tf) {
          return {
            answer: null,
            lost: tf instanceof SyntaxError ? null : {
              error: tf
            }
          }
        }
      }(Ef), Df = null !== af && "string" === typeof af.error ? af.error : null;
      var zf;
      null !== Df && (null === (zf = If.onRefusal) || void 0 === zf || zf.call(If));
      return (0, ef.s)(Lf), {
        response: Ef,
        answer: af,
        refusal: Df,
        lost: sf
      }
    }

    function Uf(ff, tf) {
      return new af.m(ff, "number" === typeof(null === tf || void 0 === tf ? void 0 : tf.code) ? tf.code : 0, (0, Ef.l)(ff).text)
    }
    class Jf extends Error {
      constructor(ff, tf) {
        super(ff), this.code = tf, this.name = "SeatHttpError"
      }
    }
    async function rf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: ef,
        answer: Lf,
        refusal: nf,
        lost: Ef
      } = await wf(uf(ff, "reconnect", tf), JSON.stringify({
        reconnectionToken: If
      }), bf);
      if (null !== Ef) throw Ef.error;
      if (!ef.ok) {
        const ff = null !== Lf && "number" === typeof Lf.code && 0 !== Lf.code ? Lf.code : ef.status;
        throw new Jf(`the seat's reconnect was refused: ${null!==nf&&void 0!==nf?nf:`HTTP ${ef.status}`}`, ff)
      }
      if (null !== nf) throw Uf(nf, Lf);
      if (null === Lf || !kf(Lf)) throw new Error("the seat's reconnect answered " + (null === Lf ? "without JSON" : "without a seat"));
      return {
        ...Lf,
        reconnectionToken: If
      }
    }
    const Tf = 10;

    function Of(ff) {
      if (ff.byteLength < 2 || ff[0] !== Tf) return null;
      const tf = 2 + ff[1];
      return tf > ff.byteLength ? null : (new TextDecoder).decode(ff.subarray(2, tf))
    }

    function kf(ff) {
      const tf = ff.room;
      return "string" === typeof ff.sessionId && "object" === typeof tf && null !== tf && "string" === typeof tf.roomId && "string" === typeof tf.processId && "string" === typeof tf.name
    }
  },
  41884: (ff, tf, If) => {
    If.d(tf, {
      A: () => Pf,
      B: () => Qf,
      E: () => lf,
      G: () => kf,
      J: () => Af,
      M: () => rf,
      P: () => Tf,
      Q: () => Cf,
      U: () => Bf,
      X: () => Vf,
      Z: () => Xf,
      ab: () => yf,
      d: () => ef,
      db: () => Uf,
      eb: () => wf,
      h: () => Rf,
      ib: () => Jf,
      j: () => jf,
      mb: () => Of,
      n: () => Sf,
      r: () => uf,
      u: () => of,
      w: () => Yf,
      z: () => Kf
    });
    var bf = If(3625);
    const ef = {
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

    function Lf(ff, tf) {
      return !ArrayBuffer.isView(ff) || ff instanceof DataView ? Array.isArray(ff) ? ff.map((ff => tf(ff))) : ff : Array.from(ff, (ff => tf(ff)))
    }

    function nf(ff) {
      if ("string" !== typeof ff) return ff;
      for (let tf = 0; tf < ff.length; tf++) {
        const If = ff.charCodeAt(tf);
        if (If >= 55296 && If <= 57343) return af.decode(Ef.encode(ff))
      }
      return ff
    }
    const Ef = new TextEncoder,
      af = new TextDecoder;

    function df(ff) {
      return ff
    }
    let sf;

    function Df(ff) {
      return null === ff || "object" !== typeof ff ? ff : [nf(ff.policy), nf(ff.Sa)]
    }

    function zf(ff) {
      return null === ff || "object" !== typeof ff ? ff : [Lf(ff.jt, df), Lf(ff.Aa, df)]
    }

    function uf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Xn), nf(tf.Cn)];
      var tf
    }

    function Xf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.id, tf.Us];
      var tf
    }

    function of(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.JI, nf(tf.rI), tf.TI, nf(tf.KI), tf.YI, tf.AI, tf.lc, nf(tf.Bc), nf(tf.Qc)];
      var tf
    }

    function Cf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.jc, df), tf.Rc];
      var tf
    }

    function wf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.Is, (ff => nf(ff))), nf(tf.bs), tf.es];
      var tf
    }

    function Uf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.zd, df), nf(tf.ud), nf(tf.Xd), tf.od];
      var tf
    }

    function Jf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.JL), nf(tf.rL)];
      var tf
    }

    function rf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.uc)];
      var tf
    }

    function Tf(ff) {
      return nf(ff)
    }

    function Of(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Xc), nf(tf.oc), nf(tf.policy), nf(tf.Sa), Lf(tf.Cc, (ff => nf(ff)))];
      var tf
    }

    function kf(ff) {
      return Df(ff)
    }

    function Kf(ff) {
      return Df(ff)
    }

    function lf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Kc)];
      var tf
    }

    function Bf(ff) {
      return ff
    }

    function Qf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.rs), nf(tf.Ts)];
      var tf
    }

    function Yf(ff) {
      return nf(ff)
    }

    function Af(ff) {
      return zf(ff)
    }

    function Sf(ff) {
      return zf(ff)
    }

    function Vf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Hc)];
      var tf
    }

    function jf(ff) {
      return (sf ??= (0, bf.d)().map((ff => ff.name)), sf).map((tf => {
        return "string" === typeof(If = ff[tf]) ? nf(If) : Lf(If, df);
        var If
      }))
    }

    function Rf(ff) {
      return nf(ff)
    }

    function Pf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Oc), nf(tf.kc)];
      var tf
    }

    function yf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.wc, tf.Uc, tf.Jc];
      var tf
    }
  },
  7190: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Ef
    });
    var bf = If(2759),
      ef = If(7192);
    let Lf = null;

    function nf(ff) {
      Lf = {
        pack: ff.metaData.id === bf.b ? null : ff
      }
    }

    function Ef(ff) {
      return !(null === Lf || !(0, ef.i)(Lf.pack, ff)) && (Lf = null, !0)
    }
  },
  39622: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37188: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      d: () => bf
    });
    const bf = "bloxd-wasm-joined",
      ef = "bloxd-wasm-first-view"
  },
  42024: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      followPageUiPack: () => Jz,
      loadGameAheadOfCode: () => Fc,
      packForGame: () => Uz,
      playWasmGame: () => jz,
      prefetchWasmPreviews: () => Gc,
      setGamePackConfirm: () => sD,
      startWasmPlay: () => Kz,
      startWasmPreviews: () => Nc
    });
    var bf = If(876),
      ef = If(1425),
      Lf = If(723),
      nf = If(42026),
      Ef = If(2412),
      af = If(28),
      df = If(6554),
      sf = If(1622),
      Df = If(2121),
      zf = If(1628),
      uf = If(37548),
      Xf = If(1490),
      of = If(11541),
      Cf = If(861),
      wf = If(1494),
      Uf = If(5256),
      Jf = If(2284),
      rf = If(5286);
    let Tf = null,
      Of = null,
      kf = null,
      Kf = !1,
      lf = "previews",
      Bf = null,
      Qf = !1,
      Yf = 0,
      Af = null,
      Sf = 0;

    function Vf(ff) {
      lf = ff
    }

    function jf(ff) {
      var tf;
      const If = ff instanceof Error ? ff.name : null;
      return null !== (tf = Cf.e.find((ff => ff === If))) && void 0 !== tf ? tf : "other"
    }

    function Rf() {
      Tf ??= performance.now()
    }

    function Pf() {
      yf(null === Bf || "ok" === Bf ? "stopped" : Bf)
    }

    function yf(ff) {
      var tf;
      const If = Af;
      if (null === If) return;
      Af = null;
      const bf = performance.now();
      (0, wf.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (tf = Of) && void 0 !== tf ? tf : If) - If)),
        bootMs: Math.round(bf - If),
        recycles: Yf
      }, {
        outcome: ff,
        deviceMemory: (0, Uf.m)()
      })
    }

    function mf(ff) {
      Of ??= performance.now(), Bf = ff, Sf > 0 && hf()
    }

    function hf() {
      null !== Of && null !== Bf && (0, Xf.D)("wasm_loaded", Of, `${Bf}:${(0,Uf.m)()}`)
    }
    const vf = {
      ready: () => {
        Jf.e.markAdmissionAwaited()
      },
      adEnded: () => {
        Jf.e.markJoinAdEnded()
      },
      admitted: () => {
        Jf.e.markAdmitted()
      }
    };
    var Nf = If(42028),
      Gf = If(440),
      Zf = If(799),
      xf = If(36);
    var Mf = If(40265),
      Wf = If(1827),
      qf = If(42033),
      gf = If(11489),
      pf = If(8601),
      Ff = If(40924),
      Hf = If(6953),
      ft = If(39900),
      tt = If(41945),
      It = If(41884);
    const bt = {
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

    function et(ff) {
      const tf = {
        ...tt.b[ff]
      };
      for (const If of Object.keys(bt[ff])) delete tf[If];
      return tf
    }

    function Lt() {
      var ff, tf;
      return null === (ff = null === (tf = (0, ft.i)()) || void 0 === tf ? void 0 : tf.localPlayerAlive()) || void 0 === ff || ff
    }

    function nt() {
      var ff, tf;
      return null !== (ff = null === (tf = (0, ft.i)()) || void 0 === tf ? void 0 : tf.localDeaths()) && void 0 !== ff ? ff : null
    }
    const Et = {
        current: Lt,
        watch: ff => {
          let tf = Lt(),
            If = nt();
          return (0, Hf.t)((() => {
            const bf = Lt(),
              ef = nt(),
              Lf = null !== ef && null !== If && ef !== If;
            If = ef, Lf ? (tf || ff(!0), ff(!1), bf && ff(!0), tf = bf) : bf !== tf && (tf = bf, ff(bf))
          }))
        }
      },
      dt = {
        states: {
          ...et("states"),
          localPlayerAlive: Et
        },
        events: {
          ...et("events"),
          localPlayerAliveSet: {
            watch: Et.watch
          }
        },
        commands: {
          ...et("commands"),
          respawn: () => {
            var ff;
            null === (ff = (0, ft.i)()) || void 0 === ff || ff.respawn()
          },
          playEmote: ff => {
            var tf;
            null === (tf = (0, ft.i)()) || void 0 === tf || tf.send(It.d.PlayEmote, (0, It.M)({
              uc: ff
            }))
          },
          applyTemporaryThirdPerson: ff => {
            var tf;
            let {
              durationMs: If
            } = ff;
            null === (tf = (0, ft.i)()) || void 0 === tf || tf.thirdPersonFor(If)
          },
          bindCustomButtonKeys: ff => {
            var tf;
            null === (tf = (0, ft.i)()) || void 0 === tf || tf.bindCustomButtonKeys(ff)
          },
          pressCustomButton: ff => {
            var tf;
            let {
              id: If,
              down: bf
            } = ff;
            null === (tf = (0, ft.i)()) || void 0 === tf || tf.pressCustomButton(If, bf)
          },
          setLookSensitivity: () => {},
          wakeUp: ff => {
            const tf = (0, It.X)({
                Hc: ff
              }),
              If = () => {
                const ff = (0, ft.i)();
                return !(null !== ff && void 0 !== ff && ff.isSessionLive) || ff.send(It.d.StopSleeping, tf)
              };
            if (!If()) {
              const ff = (0, Hf.t)((() => {
                If() && ff()
              }))
            }
          },
          setCameraZoom: ff => {
            var tf;
            null === (tf = (0, ft.i)()) || void 0 === tf || tf.setCameraZoom(ff)
          }
        },
        queries: et("queries"),
        lookups: {
          ...et("lookups"),
          cameraZoom: () => {
            var ff, tf;
            return null !== (ff = null === (tf = (0, ft.i)()) || void 0 === tf ? void 0 : tf.cameraZoom()) && void 0 !== ff ? ff : 0
          }
        }
      };
    var ct = If(39915),
      st = If(6498),
      Dt = If(39904),
      zt = If(39907),
      ut = If(42038),
      Xt = If(1436),
      ot = If(109),
      Ct = If(6259),
      wt = If(3116),
      Ut = If(1343);
    const Jt = {
      Fa: () => (0, Xt.e)(),
      inbuiltOverwritten: () => Ct.h,
      reflectApplyHit: () => Ut.b,
      definerHit: () => ot.currentUrl.c,
      emitReplaced: () => (0, af.c)(),
      confirmMesh: () => (0, wt.b)(),
      confirmMeshHitStack: () => (0, wt.f)()
    };
    var rt = If(39917),
      Tt = If(42046);
    var Ot = If(22),
      kt = If(2421),
      Kt = If(2387),
      lt = If(2464),
      Bt = If(1379),
      Qt = If(1431),
      Yt = If(39705);

    function At() {
      return Qt.f.get().getCurrentLanguageCode()
    }

    function St(ff) {
      const tf = () => {
        ff({
          translate: (ff, tf) => (0, Bt.v)(At(), ff, tf),
          keyBindingText: ff => {
            const tf = (0, Kt.u)(ff, Ot.c.get("isTouchScreen"));
            return null !== tf ? (0, Bt.w)(At(), tf.translationKey, tf.params) : (0, Kt.o)((0, Kt.q)(ff))
          },
          socialBadge: lt.m,
          hiddenNames: kt.c.shown,
          loadsFontRest: (0, Yt.d)(At())
        })
      };
      let If = !1;
      const bf = () => {
        const ff = At();
        (0, Bt.o)(ff).then((() => {
          If || ff !== At() || tf()
        }))
      };
      let ef = (0, lt.q)();
      tf(), bf();
      const Lf = [(0, Qt.g)((() => {
        tf(), bf()
      })), (0, af.g)("customBindingsChanged", tf), (0, af.g)("appManagerUpdated|isTouchScreen", tf), (0, lt.e)((() => {
        const ff = (0, lt.q)();
        ff !== ef && (ef = ff, tf())
      })), kt.c.subscribe(tf)];
      return () => {
        If = !0;
        for (const ff of Lf) ff()
      }
    }
    var Vt = If(1384),
      jt = If(41792),
      Rt = If(39957);
    const Pt = {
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
      wasmScreens: Vt.wasmScreens
    };
    let yt = null;

    function mt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === yt ? function(ff) {
        var tf, If;
        let bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [ef, Lf] = ff.split(":"), nf = null !== (tf = null === (If = Pt[ef]) || void 0 === If ? void 0 : If[Lf]) && void 0 !== tf ? tf : ff;
        return nf.replace(/\{\{(\w+)\}\}/g, ((ff, tf) => {
          var If;
          return null !== (If = bf[tf]) && void 0 !== If ? If : ff
        }))
      }(ff, tf) : yt(ff, tf)
    }

    function ht(ff, tf) {
      (0, jt.c)();
      const If = document.createElement("div");
      If.setAttribute("role", "alertdialog"), If.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const bf = document.createElement("div");
      bf.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const ef = document.createElement("h2");
      ef.textContent = mt(ff.title);
      const Lf = document.createElement("p");
      if (Lf.textContent = mt(ff.help, ff.helpValues), Lf.style.whiteSpace = "pre-line", bf.append(ef, Lf), ff.discordLink) {
        const ff = document.createElement("a");
        ff.href = Rt.b, ff.target = "_blank", ff.rel = "noreferrer", ff.style.color = "#8ab4ff", ff.textContent = mt("wasmScreens:reportOnDiscord"), bf.append(ff)
      }
      const nf = document.createElement("div");
      return nf.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", bf.append(nf), If.append(bf), document.body.append(If), new Promise((bf => {
        const ef = ff => {
            null === tf || void 0 === tf || tf.removeEventListener("abort", Lf), If.remove(), bf(ff)
          },
          Lf = () => {
            ef(!1)
          };
        null === tf || void 0 === tf || tf.addEventListener("abort", Lf, {
          once: !0
        });
        const Ef = (ff, tf) => {
          const If = document.createElement("button");
          If.textContent = mt(ff), If.style.cssText = "padding:0.5rem 1.25rem;font:inherit", If.addEventListener("click", (() => {
            ef(tf)
          })), nf.append(If)
        };
        null !== ff.cancel && Ef(ff.cancel, !1), Ef(ff.confirm, !0)
      }))
    }
    var vt = If(11486),
      Nt = If(736),
      Gt = If(743),
      Zt = If(2441),
      xt = If(3087),
      it = If(42022),
      Mt = If(3091);
    const Wt = ["none", "idle", "now"];

    function qt() {
      const ff = () => (0, xt.x)();
      return {
        memoryBytes: () => (0, xt.o)().buffer.byteLength,
        reserveUpFront: tf => ff().KD(tf),
        reserveAhead: tf => ff().kD(tf),
        setCeiling: tf => {
          ff().lD(tf)
        },
        lowWater: () => Wt[ff().OD()] ?? "none",
        stats: () => function(ff) {
          const tf = new Uint32Array((0, xt.o)().buffer, ff, 17),
            If = ff => tf[ff] ?? 0,
            bf = ff => ({
              upFront: If(ff),
              ahead: If(ff + 1),
              onDemandInFrame: If(ff + 2),
              onDemand: If(ff + 3)
            });
          return {
            memoryBytes: If(0),
            initialBytes: If(1),
            liveBytes: If(2),
            peakLiveBytes: If(3),
            headroomBytes: If(4),
            unusedBytes: If(5),
            ceilingBytes: If(6),
            reservesRefused: If(7),
            grows: bf(8),
            grownBytes: bf(12),
            allocationsRefused: If(16)
          }
        }(ff().QD()),
        takeBallast: () => ff().YD(),
        takePressure: () => ff().VD()
      }
    }
    var gt = If(6818),
      pt = If(6256);
    var Ft = If(41984),
      Ht = If(1503),
      fI = If(2256),
      tI = If(1510),
      II = If(5296),
      bI = If(2439),
      eI = If(3118),
      LI = If(40272),
      nI = If(944);
    var EI = If(5561);
    let aI = null;
    var dI = If(1387),
      cI = If(1404),
      sI = If(2298),
      DI = If(6154),
      zI = If(6238),
      uI = If(5775),
      XI = If(70),
      oI = If(1004),
      CI = If(2265),
      wI = If(998),
      UI = If(37255),
      JI = If(987),
      rI = If(42054),
      TI = If(6955),
      OI = If(6181);

    function kI(ff) {
      let {
        surface: tf,
        backend: If
      } = ff;
      const bf = (ef = tf.width, Lf = tf.height, Math.max(0, ef) * Math.max(0, Lf) * 8);
      var ef, Lf;
      if ("webgl" !== If && "webgl1" !== If) return bf;
      try {
        var nf;
        const ff = tf,
          bf = "webgl" === If ? ff.getContext("webgl2") : ff.getContext("webgl");
        null === bf || void 0 === bf || null === (nf = bf.getExtension("WEBGL_lose_context")) || void 0 === nf || nf.loseContext()
      } catch {}
      return bf
    }
    var KI = If(6197);

    function lI(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var If;
        const bf = tf(),
          ef = ff ? bf.getContext("webgl") : bf.getContext("webgl2");
        return null !== ef && (null === (If = ef.getExtension("WEBGL_lose_context")) || void 0 === If || If.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var BI = If(42005),
      QI = If(40257);
    const YI = "[bloxd-wasm-client]",
      AI = [6e4, 12e4];
    let SI, VI = null;

    function jI(ff, tf) {
      clearTimeout(SI), VI = ff;
      const If = (ff, bf, ef) => {
        SI = setTimeout((() => {
          const {
            due: ef,
            filledBefore: Lf
          } = (0, BI.b)(), nf = function(ff, tf, If) {
            if (!(0, QI.e)()) return "gate";
            const bf = ff.joined();
            return null === bf ? "no-game" : bf !== VI ? "other-game" : ff.halted() ? "halted" : tf > 0 ? null : If > 0 ? "filled-before" : "none-listed"
          }(tf, ef, Lf);
          if ((0, wf.logClientMeasurement)("wasm_cache_fill", {
              due: ef,
              filledBefore: Lf,
              atS: bf / 1e3
            }, {
              result: null !== nf && void 0 !== nf ? nf : "filling"
            }), null === nf) {
            console.info(`${YI} wasm cache fill: downloading ${ef} module(s) for the HTTP cache, ${bf/1e3} s after playable`);
            const ff = performance.now();
            return void(0, BI.d)().then((tf => {
              let {
                downloaded: If,
                failed: bf
              } = tf;
              const ef = (0, BI.b)().due,
                Lf = Math.round(performance.now() - ff),
                nf = bf > 0 ? "failed" : ef > 0 ? "left" : "filled";
              (0, wf.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: If,
                failed: bf,
                left: ef,
                ms: Lf
              }, {
                result: nf
              }), console.info(`${YI} wasm cache fill ${nf}: ${If} downloaded, ${bf} failed, ${ef} still due, ${Lf} ms`)
            }))
          }
          const Ef = "gate" === nf ? void 0 : AI[ff + 1],
            af = `${YI} wasm cache fill skipped: ${nf}, ${bf/1e3} s after playable, ${`${ef} module(s) due, ${Lf} filled before`}${void 0===Ef?"":"; checking again later"}`;
          "none-listed" === nf || "filled-before" === nf ? console.info(af) : "gate" !== nf && console.warn(af), void 0 !== Ef && If(ff + 1, Ef, Ef - bf)
        }), ef)
      };
      If(0, AI[0], AI[0])
    }
    var RI = If(1128);
    const PI = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var yI = If(42061);
    class mI {
      constructor(ff, tf, If) {
        this.showView = ff, this.holdForAd = tf, this.render = If
      }
      pointerUnlockRequestsChanged() {
        (0, rI.A)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, rI.l)())
        }]
      }
      setGameViewShown(ff) {
        this.showView(ff)
      }
      setGameView(ff) {
        (0, yI.j)(ff)
      }
      videoAdHold(ff, tf) {
        this.holdForAd(ff, tf)
      }
      gameRender() {
        return this.render()
      }
    }
    class hI {
      leave(ff) {
        ! function(ff) {
          if (null !== (0, zf.c)().websocketUrl) try {
            (0, Hf.B)().leaveGame(ff)
          } finally {
            (0, zf.t)({
              websocketUrl: null
            })
          }
        }(ff)
      }
      isReplay() {
        return !1
      }
    }
    class vI {
      constructor(ff) {
        this.workMs = ff
      }
      watchFrameStarts(ff) {
        return (0, Hf.p)(ff)
      }
      watchFrames(ff) {
        return (0, Hf.m)(ff)
      }
      watchTicks(ff) {
        return (0, Hf.t)(ff)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var NI = If(39963),
      GI = If(1632),
      ZI = If(42065);

    function xI(ff) {
      return ff >= 0 ? Math.min(1, ff) : 0
    }

    function iI(ff, tf) {
      const {
        fade: If
      } = ff;
      return null === If || tf - If.at >= If.ms ? ff.volume : If.from + (ff.volume - If.from) * Math.max(0, (tf - If.at) / If.ms)
    }

    function MI(ff) {
      const tf = Object.entries(ff),
        If = new Uint32Array(tf.length);
      let bf = 0;
      for (const [nf, [, Ef]] of tf.entries()) If[nf] = Ef.length, bf += Ef.length;
      const ef = new Float64Array(3 * bf);
      let Lf = 0;
      for (const [, nf] of tf)
        for (const ff of nf) ef.set(ff, Lf), Lf += 3;
      return {
        blocks: tf.map((ff => {
          let [tf] = ff;
          return tf
        })).join("\0"),
        counts: If,
        values: ef
      }
    }
    class WI {
      constructor(ff, tf) {
        this.core = ff, this.warn = tf, this.latest = 0
      }
      async feed() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qI;
        const tf = ++this.latest;
        let If;
        try {
          If = await ff()
        } catch (bf) {
          return void(this.core.isStopped || tf !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", bf))
        }
        tf === this.latest && (this.core.setBlockColours(If) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function qI() {
      return MI((await If.e(10).then((() => If(37617)))).averageColors)
    }
    var gI = If(6959),
      pI = If(6964),
      FI = If(39865),
      HI = If(5532),
      fb = If(39961),
      tb = If(39832),
      Ib = If(728),
      bb = If(41077),
      eb = If(726),
      Lb = If(452),
      nb = If(39767);
    const Eb = [3e4, 12e4, 3e5];
    class ab extends Error {}
    const db = {
      mobTypes: Ib.j,
      vehicleTypes: bb.d,
      mobAiStates: Ib.i,
      playerPoses: eb.o
    };
    var cb = If(39749),
      sb = If(39773),
      Db = If(39794),
      zb = If(39859),
      ub = If(5252),
      Xb = If(1226),
      ob = If(42071),
      Cb = If(42078),
      wb = If(3130),
      Ub = If(1480);
    const Jb = "Reconnecting";
    class rb {
      constructor(ff) {
        this.hooks = ff, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ff => {
          ff.persisted || this.leave()
        }, this.controller = new wb.i((tf => ff.reconnect(tf)), {
          isSessionLive: () => !this.ended && ff.isLive(),
          onPhaseChanged: ff => {
            this.onPhaseChanged(ff)
          },
          onReconnected: tf => {
            ff.onReconnected(tf)
          },
          onGaveUp: tf => {
            !this.ended && ff.isLive() && ff.onGaveUp(this.sessionBased, tf)
          }
        })
      }
      onInitialInfo(ff, tf) {
        this.graceMs = ff, this.sessionBased = tf
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ff) {
        this.ended || this.controller.onConnectionLost(ff, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ff = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          tf = this.controller.heldToken;
        this.end(), ff && "" !== tf && this.hooks.releaseSeat(tf)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ff) {
        const tf = (0, wb.I)(ff);
        tf !== this.stopped && (this.stopped = tf, this.hooks.freeze(tf));
        const If = "frozen" === ff || "resuming" === ff && this.frozen;
        If && !this.frozen ? (0, Ub.q)(Jb, {
          overridesPause: !0
        }) : !If && this.frozen && (0, Ub.o)(Jb), this.frozen = If, this.setListening("connected" !== ff), af.f.Os(wb.E, If ? "frozen" : ff)
      }
      setListening(ff) {
        ff !== this.listening && (this.listening = ff, ff ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Tb = If(6974),
      Ob = If(3924);
    const kb = Ob.x.KeysDisabled | Ob.x.LookFrozen | Ob.x.ClicksSuppressed,
      Kb = wb.m;
    var lb = (0, Cb.e)("resumingConn");
    class Bb {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ff, this.now = tf, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, lb, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new rb({
          reconnect: ff => this.reconnect(ff),
          isLive: () => ff.isLive(),
          onReconnected: tf => {
            this.landed = tf, ff.onReconnected(tf), this.landIfResumed()
          },
          onGaveUp: (tf, If) => {
            this.abortAttempt(), ff.onGaveUp(tf, If)
          },
          freeze: tf => {
            ff.rV(tf), (0, Tb.h)(kb, tf ? kb : 0, "reconnectFreeze")
          },
          releaseSeat: ff => {
            this.releaseSeat(ff)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, ob.d)(this, lb)[lb]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ff) {
        let {
          conn: tf,
          graceMs: If,
          sessionBased: bf,
          replayOffer: ef
        } = ff;
        this.session.onInitialInfo(If, bf), this.isResuming() && (this.initialInfoConn = tf, this.initialInfoOffer = ef, this.landIfResumed())
      }
      onResumeComplete(ff) {
        0 !== ff && (ff === (0, ob.d)(this, lb)[lb] ? ((0, ob.d)(this, lb)[lb] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ff))
      }
      onDropped(ff) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, ob.d)(this, lb)[lb] = 0, this.session.onConnectionLost(ff)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, ob.d)(this, lb)[lb] = 0, this.session.end()
      }
      reconnect(ff) {
        const tf = this.attempt;
        if (null !== tf && this.awaitingJoinRoom(tf)) return tf.result;
        this.abortAttempt();
        const If = new AbortController,
          bf = this.drops,
          ef = {
            attachedAt: null
          },
          Lf = this.shell.reconnect(ff, If.signal, (() => {
            ef.attachedAt = this.now()
          })).then((ff => {
            if (this.clearAttempt(nf), this.drops !== bf) throw new Error("the resumed room dropped before its attempt settled");
            return ff
          }), (ff => {
            throw this.clearAttempt(nf), ff
          })),
          nf = {
            abort: If,
            socket: ef,
            result: Lf
          };
        return this.attempt = nf, Lf
      }
      clearAttempt(ff) {
        this.attempt === ff && (this.attempt = null)
      }
      abortAttempt() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const tf = this.attempt;
        this.attempt = null, null === tf || void 0 === tf || tf.abort.abort(ff)
      }
      awaitingJoinRoom(ff) {
        const tf = ff.socket.attachedAt;
        return null !== tf && this.now() - tf < Kb
      }
      releaseSeat(ff) {
        const tf = this.attempt,
          If = null !== tf && this.awaitingJoinRoom(tf);
        this.abortAttempt(new Dt.p), If || this.shell.releaseSeat(ff)
      }
      landIfResumed() {
        const ff = this.landed;
        if (null !== ff && ff.conn === this.initialInfoConn) {
          const tf = this.initialInfoOffer && this.completedEarlyConn !== ff.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !tf) return void this.session.onResumed();
          (0, ob.d)(this, lb)[lb] = ff.conn, this.session.onResuming()
        }
      }
    }
    class Qb {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ff, this.now = tf, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ff;
          const tf = this.now(),
            If = tf - this.lastCheckAt <= 2e3;
          this.lastCheckAt = tf;
          const bf = "visible" === document.visibilityState;
          !bf || If && this.wasVisible || (this.resumedAt = tf), this.wasVisible = bf, bf && null !== (ff = PI.serverSilenceExcused) && void 0 !== ff && ff.call(PI) ? this.lastHeardAt = tf : bf && tf - this.lastHeardAt > 12e3 && tf - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = tf(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var Yb = If(42085),
      Ab = If(39812),
      Sb = If(39803),
      Vb = If(2759),
      jb = If(2364),
      Rb = If(6007),
      Pb = If(39841),
      yb = If(7190);

    function mb(ff) {
      let {
        pack: tf,
        gameSource: If
      } = ff;
      if (null !== If && "" !== If) return `game:${If}`;
      if (null === tf) return "default";
      const {
        id: bf,
        version: ef
      } = tf.metaData;
      if (bf !== Vb.m.CUSTOM) return `${bf}@${ef}`;
      const Lf = [];
      for (const nf of [tf.textureOverrides, tf.modelOverrides, tf.animations])
        for (const [ff, tf] of Object.entries(null !== nf && void 0 !== nf ? nf : {})) Lf.push(`${ff}:${tf.length}`);
      return `${bf}:${(0,jb.k)(Lf.join())}`
    }
    var hb = If(6227),
      vb = If(5542),
      Nb = If(42091),
      Gb = If(1194),
      Zb = If(5545),
      xb = If(99),
      ib = If(5350),
      Mb = If(5312),
      Wb = If(5335),
      qb = If(5318),
      gb = If(37307),
      pb = If(6022),
      Fb = If(39896),
      Hb = If(39887),
      fe = If(39898);
    const te = pI.$.ChunkRequested | pI.$.ChunkStored | pI.$.MeshLanded | pI.$.PlayerChunk | pI.$.WorldgenQueued | pI.$.WorldgenGenerated;
    var Ie = If(5753),
      be = If(40788),
      ee = If(3927),
      Le = If(1975),
      ne = If(2047),
      Ee = If(4418),
      ae = If(766),
      de = If(821);
    const ce = 5,
      se = 1e4,
      De = 150,
      ze = De + 10;
    let ue, Xe = [],
      oe = 0,
      Ce = !1;

    function we(ff, tf) {
      Ce || (Ce = !0, document.addEventListener("pointerlockchange", (() => {
        oe++
      })));
      const If = oe,
        bf = performance.now();
      clearTimeout(ue), ue = setTimeout((() => {
        const ef = performance.now();
        ef - bf > 2 * De || !ff() || ! function(ff) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && oe === ff && !(0, Df.i)()
        }(If) || (Xe = Xe.filter((ff => ef - ff < se)), Xe.length >= ce || (Xe.push(ef), window.focus(), tf()))
      }), De)
    }
    var Ue = If(2149);

    function Je(ff) {
      const tf = ff instanceof Element && ff !== document.body && ff !== document.documentElement && !(0, ne.m)(ff) && !ff.closest("#root");
      return {
        editable: (0, Ue.e)(ff),
        outsideView: tf
      }
    }
    var re = If(3936),
      Te = If(6972),
      Oe = If(2847),
      ke = If(42098);
    const Ke = 1e3 / 72;
    class le {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ff, tf, If) {
        if (null !== this.fell) return null;
        if (!If) return this.leftPlay(), null;
        const bf = this.lastMs;
        if (this.lastMs = ff, null === bf) return null;
        const ef = ff - bf;
        if (!(ef > 0) || ef > 5e3) return this.leftPlay(), this.lastMs = ff, null;
        this.started = !0, this.playMs += ef, this.sinceEnteredMs += ef, this.windowMs += ef, this.intervals.push(ef);
        const Lf = ef > 25,
          nf = "drawn" !== tf;
        return this.late += Lf ? 1 : 0, this.undrawn += nf ? 1 : 0, this.hitches += Lf || nf ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ff = this.intervals.length,
          tf = Be(this.intervals),
          If = this.late / ff,
          bf = this.undrawn / ff,
          ef = tf <= 20 && this.hitches / ff >= .2,
          Lf = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Lf ? (this.badInRow = ef ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: tf,
          lateShare: If,
          undrawnShare: bf
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Be(ff) {
      var tf;
      const If = [...ff].sort(((ff, tf) => ff - tf));
      return null !== (tf = If[If.length >> 1]) && void 0 !== tf ? tf : Number.NaN
    }
    const Qe = 1e3,
      Ye = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Ae = null,
      Se = !1;

    function Ve(ff, tf) {
      if (!Se) return;
      null !== Ae && Ae[tf ? "lookStamps" : "pressStamps"]++;
      const If = tf ? "look" : "press";
      ff < Ye[If] && (Ye[If] = ff)
    }

    function je(ff, tf, If, bf) {
      if ("mid_frames" !== tf) return ff;
      const {
        parts: ef,
        overridden: Lf
      } = (0, qb.j)();
      if (!ef.has("transfer")) return console.info(`[mid frames] parts ${[...ef].join(",")||"none"}: no transfer`), ff;
      Lf && console.info(`[mid frames] parts ${[...ef].join(",")}`);
      const nf = If ? bf ? function() {
        var ff;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const tf = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === tf || void 0 === tf || null === (ff = tf.getExtension("WEBGL_lose_context")) || void 0 === ff || ff.loseContext(), null !== tf
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== nf ? (console.info(`[mid frames] none this session: ${nf}`), ff) : ff.transferControlToOffscreen()
    }
    class Re {
      constructor() {
        this.element = null
      }
      set(ff) {
        if (ff === (null !== this.element)) return;
        var tf;
        if (!ff) return null === (tf = this.element) || void 0 === tf || tf.remove(), void(this.element = null);
        const If = document.createElement("div");
        If.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(If), If.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = If
      }
    }
    class Pe {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ff, this.sumMs = 0, this.count = 0
      }
      add(ff) {
        this.sumMs += ff, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ff) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class ye {
      constructor(ff, tf, If) {
        var bf, ef;
        this.arm = ff, this.offscreen = tf, this.host = If, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Re, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Oe.n)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Pe(null === (bf = this.lagSamples) || void 0 === bf ? void 0 : bf.raf), this.lagMid = new Pe(null === (ef = this.lagSamples) || void 0 === ef ? void 0 : ef.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new le, this.drewMid = !1;
        const {
          parts: Lf,
          overridden: nf
        } = (0, qb.j)();
        this.parts = Lf, this.partsOverridden = nf, this.since = performance.now(), Se = !0, Ye.look = 1 / 0, Ye.press = 1 / 0, null !== this.lagSamples && (Ae = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ff, tf, If, bf) {
          window.__bloxdMidFrameLag = () => ({
            arm: ff,
            offscreen: tf,
            raf: me(If.raf),
            mid: me(If.mid),
            counts: {
              ...bf
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Ae))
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
      holds(ff, tf) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ff && !(0, ke.f)(Qe, tf)
      }
      animationFrame(ff) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ff - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ff
      }
      afterAnimationFrame(ff, tf, If) {
        const bf = performance.now();
        "drawn" === tf && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, bf, !0));
        const ef = this.host.inGame(),
          Lf = this.fallBackWatch.frame(ff, tf, ef && !document.hidden);
        if (null !== Lf && this.fallBack(Lf), this.hold.set(this.holds(ef, bf)), bf - this.since >= 6e4 && this.Vs(bf), !this.drawsMids) return;
        const nf = this.intervalMs(),
          Ef = this.skipWhy(ef, nf, tf, bf - If, bf);
        null === Ef ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ff + nf / 2 - bf))) : this.skip(Ef)
      }
      fallBack(ff) {
        this.clearTimer(),
          function(ff, tf, If) {
            (0, wf.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ff.playMs / 1e3),
              median_ms: Math.round(10 * ff.medianMs) / 10,
              late_pct: Math.round(100 * ff.lateShare),
              undrawn_pct: Math.round(100 * ff.undrawnShare)
            }, {
              ...If,
              drew: tf ? "yes" : "no"
            }), (0, Xf.B)({
              value: tf ? "midfb_drew" : "midfb_shadow",
              playMs: ff.playMs
            })
          }(ff, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Se = !1, this.Vs(performance.now())
      }
      skipWhy(ff, tf, If, bf, ef) {
        return ff ? document.hidden ? "hidden" : (0, ke.f)(Qe, ef) ? "projected" : tf >= Ke && tf <= 20 ? "paced" === If ? "gpu_paced" : Math.max(bf, this.midCostMs) > tf / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, ke.f)(Qe, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ff = performance.now(),
          tf = this.host.runMid(ff);
        switch (this.midCostMs = performance.now() - ff, tf) {
          case gI.Mb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case gI.Mb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case gI.Mb.NotDrawn:
            this.skip("not_drawn");
            break;
          case gI.Mb.Refused:
            this.skip("refused"), this.countRefusal(ff)
        }
      }
      intervalMs() {
        return Be(this.intervals)
      }
      skip(ff) {
        var tf;
        this.skips.set(ff, (null !== (tf = this.skips.get(ff)) && void 0 !== tf ? tf : 0) + 1), null !== this.lagSamples && this.count(`skip_${ff}`)
      }
      countRefusal(ff) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const tf = this.host.midRefusal(ff);
        0 === tf && this.count("refused_unexplained");
        for (let If = 0; If < 32; If++) tf & 1 << If && this.count(`refused_bit_${If}`)
      }
      count(ff) {
        var tf;
        null !== this.lagSamples && null !== Ae && (Ae[ff] = (null !== (tf = Ae[ff]) && void 0 !== tf ? tf : 0) + 1)
      }
      drew(ff, tf, If) {
        const bf = If ? Math.min(Ye.look, Ye.press) : Ye.look;
        bf !== 1 / 0 && ff.add(tf - bf), Ye.look = 1 / 0, If && (Ye.press = 1 / 0)
      }
      Vs(ff) {
        var tf, If;
        const bf = (ff - this.since) / 1e3;
        if (0 === this.rafDrawn || bf <= 0) return void(this.since = ff);
        const ef = this.intervalMs(),
          Lf = {
            seconds: Math.round(bf),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / bf * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(ef) ? Math.round(10 * ef) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [nf, Ef] of this.skips) Lf[`skip_${nf}`] = Ef;
        (0, wf.logClientMeasurement)("mid_frames", Lf, this.tags), this.since = ff, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Pe(null === (tf = this.lagSamples) || void 0 === tf ? void 0 : tf.raf), this.lagMid = new Pe(null === (If = this.lagSamples) || void 0 === If ? void 0 : If.mid)
      }
    }

    function me(ff) {
      const tf = [...ff].sort(((ff, tf) => ff - tf)),
        If = ff => {
          var If;
          return 0 === tf.length ? null : null !== (If = tf[Math.min(tf.length - 1, Math.ceil(ff * tf.length) - 1)]) && void 0 !== If ? If : null
        };
      return {
        n: tf.length,
        p50: If(.5),
        p90: If(.9),
        p99: If(.99)
      }
    }
    const he = new Set([gI.ub.KeyDown, gI.ub.MouseMove, gI.ub.MouseDown, gI.ub.Wheel, gI.ub.TouchStart, gI.ub.TouchMove]);

    function ve(ff) {
      return (ff.shiftKey ? gI.Nb.Shift : 0) | (ff.ctrlKey ? gI.Nb.Ctrl : 0) | (ff.altKey ? gI.Nb.Alt : 0) | (ff.metaKey ? gI.Nb.Meta : 0) | ("repeat" in ff && ff.repeat ? gI.Nb.Repeat : 0) | (ff.isTrusted ? 0 : gI.Nb.Untrusted | function(ff) {
        try {
          const {
            editable: tf,
            outsideView: If
          } = Je(ff.target);
          return (tf ? gI.Nb.UntrustedEditable : 0) | (If ? gI.Nb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ff))
    }

    function Ne(ff) {
      return "touchOnly" !== (0, ae.e)() && "function" === typeof ff.requestPointerLock && !(0, Ee.g)(navigator.userAgent)
    }

    function Ge(ff) {
      return 0 === ff.button ? ff.altKey ? Te.i["Alt+Left Click"] : Te.i.Mouse1 : 1 === ff.button ? Te.i.Mouse2 : Te.i.Mouse3
    }

    function Ze(ff) {
      return 1 === ff ? 4 : 2 === ff ? 2 : 1 << ff
    }
    const xe = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      ie = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Me = 32768,
      We = 1;

    function qe(ff) {
      return Math.min(Math.max(Math.round(ff), 0), 65535)
    }

    function ge(ff, tf, If) {
      const bf = [],
        ef = (ff, tf, If, ef) => {
          const Lf = ff => {
            (0, ne.t)(ff) || If(ff)
          };
          ff.addEventListener(tf, Lf, ef), bf.push((() => {
            ff.removeEventListener(tf, Lf, ef)
          }))
        },
        Lf = {
          capture: !0,
          passive: !0
        },
        nf = (ff, If, bf, ef, Lf) => (!(0, re.c)() || !he.has(ff)) && (tf(ff, If, bf, ef, Lf), !0),
        Ef = () => document.pointerLockElement === ff,
        af = (0, de.g)(),
        df = ff => {
          ff.ctrlKey && If.ctrlCombosAreGames() && !(0, Tb.g)(ff.target) && ff.preventDefault()
        },
        sf = (ff, bf, ef) => {
          If.inspect(ff, bf, !1), tf(gI.ub.KeyUp, bf, 0, 0, (0, ee.n)(ef, ff.timeStamp)), If.keyReleased(bf)
        },
        Df = new Map,
        zf = (ff, tf, If) => ff[If] || ("AltRight" === tf || "ControlLeft" === tf) && ff.getModifierState("AltGraph"),
        uf = new Map,
        Xf = () => {
          Df.clear(), uf.clear()
        },
        of = ff => {
          if (ff.isTrusted && document.hasFocus())
            for (const [tf, If] of uf) uf.delete(tf), zf(ff, tf, If) || (Df.delete(tf), sf(ff, Te.i[tf], ve(ff)))
        };
      ff.tabIndex = -1;
      let Cf = 0,
        wf = 0;
      const Uf = () => {
          const tf = ff.getBoundingClientRect();
          Cf = tf.left, wf = tf.top
        },
        Jf = !If.canLock(),
        rf = Jf && (0, Ee.g)(navigator.userAgent);
      let Tf = "mouse";
      const Of = () => !Ef() && ("mouse" === Tf || !If.touchUiShown()),
        kf = (ff, tf, If) => {
          const bf = (qe(ff.clientX - Cf) | qe(ff.clientY - wf) << 16) >>> 0;
          nf(gI.ub.MouseMove, gI.Ob.Point, tf, If, bf)
        };
      let Kf = !1,
        lf = 0;
      const Bf = () => {
        Kf && (Kf = !1, If.viewShown() && (0, rI.P)())
      };
      bf.push((() => {
        clearTimeout(lf)
      })), ef(window, "keydown", (ff => {
        "Escape" === ff.key ? (0, rI.E)(!0) : ff.repeat || (0, Tb.g)(ff.target) || (Kf = !0, clearTimeout(lf), lf = window.setTimeout(Bf, 0))
      }), Lf), ef(window, "keydown", (ff => {
        Bf(), df(ff), of(ff);
        const tf = Te.i[ff.code];
        if ("number" !== typeof tf || !If.viewShown()) return;
        const bf = (0, Tb.g)(ff.target);
        bf || !If.prevents(tf) && !xe.has(ff.code) || ff.preventDefault(), ff.repeat || If.inspect(ff, tf, !0), nf(gI.ub.KeyDown, tf, 0, 0, (0, ee.n)(ve(ff), ff.timeStamp)) && Df.set(ff.code, tf), bf || If.keyPressed(tf)
      }), {
        capture: !1,
        passive: !1
      }), ef(window, "keyup", (ff => {
        "Escape" === ff.key && (0, rI.E)(!1), df(ff), Df.delete(ff.code), uf.delete(ff.code), of(ff);
        const tf = Te.i[ff.code];
        "number" === typeof tf && sf(ff, tf, ve(ff))
      }), {
        capture: !0,
        passive: !1
      }), ef(window, "mousemove", (ff => {
        "mouse" === Tf && Of() ? kf(ff, ff.movementX, ff.movementY) : Ef() ? (Ve(ff.timeStamp, !0), nf(gI.ub.MouseMove, gI.Ob.Stamped, ff.movementX, ff.movementY, (0, ee.n)(0, ff.timeStamp))) : nf(gI.ub.MouseMove, 0, ff.movementX, ff.movementY, 0)
      }), Lf);
      let Qf = 0,
        Yf = 0;
      const Af = [];
      let Sf = 0,
        Vf = !1;
      const jf = (ff, bf) => {
          var ef;
          const Lf = bf <= 2 ? null !== (ef = Af[bf]) && void 0 !== ef ? ef : Ge(ff) : void 0;
          void 0 !== Lf && If.inspect(ff, Lf, !1), tf(gI.ub.MouseUp, bf, ff.clientX, ff.clientY, (0, ee.n)(ve(ff), ff.timeStamp)), void 0 !== Lf && If.keyReleased(Lf)
        },
        Rf = (ff, tf, If) => {
          const bf = ff.isTrusted && "number" === typeof ff.buttons;
          if (If && (Sf = bf && 0 !== (ff.buttons & Ze(tf)) ? Sf | 1 << tf : Sf & ~(1 << tf)), !bf) return; - 1 === tf && 0 !== ff.buttons && (Vf = !0);
          const ef = (Yf | Qf) & Sf;
          if (0 !== ef && (-1 !== tf || Vf))
            for (let Lf = 0; ef >> Lf !== 0; Lf++) {
              const If = 1 << Lf;
              Lf !== tf && 0 !== (ef & If) && 0 === (ff.buttons & Ze(Lf)) && (Sf &= ~If, Qf &= ~If, 0 !== (Yf & If) && (Yf &= ~If, jf(ff, Lf)))
            }
        };
      let Pf = !1,
        yf = !1;
      ef(ff, "mousedown", (ff => {
        if ((0, re.c)()) return;
        of(ff), Rf(ff, ff.button, !0);
        const bf = 1 << ff.button;
        if (!Ef() && (0, rI.M)() && (0, rI.f)() && (yf = !0, !Pf)) return void(Qf |= bf);
        Qf &= ~bf;
        const ef = ff.button <= 2 ? Ge(ff) : void 0;
        void 0 !== ef && (Af[ff.button] = ef, If.inspect(ff, ef, !0)), Of() && kf(ff, 0, 0), tf(gI.ub.MouseDown, ff.button, ff.clientX, ff.clientY, (0, ee.n)(ve(ff), ff.timeStamp)), Yf |= bf, void 0 !== ef && If.keyPressed(ef)
      }), Lf), ef(window, "mouseup", (ff => {
        of(ff), Rf(ff, ff.button, !1);
        const tf = 1 << ff.button,
          If = 0 !== (Qf & ~Yf & tf);
        Qf &= ~tf, Yf &= ~tf, If || jf(ff, ff.button)
      }), Lf), ef(ff, "contextmenu", (ff => {
        ff.preventDefault()
      }), {
        passive: !1
      });
      const mf = ff => {
        (Ef() || (0, rI.i)() && (0, Ub.s)()) && (ff.ctrlKey || af && !document.fullscreenElement) && ff.preventDefault()
      };
      ef(ff, "wheel", (ff => {
        mf(ff), of(ff), Rf(ff, -1, !1), nf(gI.ub.Wheel, ff.deltaMode, ff.deltaX, ff.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const hf = {
          capture: !0,
          passive: !1
        },
        vf = ff => {
          ff ? window.addEventListener("wheel", mf, hf) : window.removeEventListener("wheel", mf, hf)
        };
      vf((0, rI.i)()), bf.push((0, rI.s)(vf)), bf.push((() => {
        vf(!1)
      }));
      const Nf = new Map,
        Gf = new Set,
        Zf = ff => {
          const tf = "stylus" === ff.touchType;
          for (const If of Nf.values())
            if (!If.touched && (tf || Math.abs(ff.clientX - If.x) <= We && Math.abs(ff.clientY - If.y) <= We)) return If.touched = !0, !0;
          return !1
        },
        xf = ff => 32767 & ff,
        Mf = new Set,
        Wf = ff => If => {
          Ve(If.timeStamp, ff === gI.ub.TouchMove);
          const bf = (0, ee.n)(ve(If), If.timeStamp);
          ff !== gI.ub.TouchStart && ff !== gI.ub.TouchMove || ((ff, If) => {
            const bf = ff.touches;
            if (bf)
              for (const ef of Mf) {
                let ff = !1;
                for (let tf = 0; tf < bf.length && !ff; tf++) ff = xf(bf[tf].identifier) === ef;
                ff || (Mf.delete(ef), tf(gI.ub.TouchCancel, ef, 0, 0, If))
              }
          })(If, bf);
          const ef = If.changedTouches;
          for (let tf = 0; tf < ef.length; tf++) {
            const If = ef[tf];
            if (ff === gI.ub.TouchStart && Zf(If) && Gf.add(If.identifier), Gf.has(If.identifier)) {
              ff !== gI.ub.TouchEnd && ff !== gI.ub.TouchCancel || Gf.delete(If.identifier);
              continue
            }
            const Lf = xf(If.identifier),
              Ef = nf(ff, Lf, If.clientX - Cf, If.clientY - wf, bf);
            ff === gI.ub.TouchStart ? Ef && Mf.add(Lf) : ff !== gI.ub.TouchMove && Mf.delete(Lf)
          }
        },
        qf = Wf(gI.ub.TouchStart);
      ef(ff, "touchstart", (ff => {
        ff.preventDefault(), (0, re.c)() || (If.touchStarting(), qf(ff))
      }), {
        passive: !1
      }), ef(ff, "touchmove", Wf(gI.ub.TouchMove), Lf), ef(ff, "touchend", Wf(gI.ub.TouchEnd), Lf), ef(ff, "touchcancel", Wf(gI.ub.TouchCancel), Lf);
      const gf = ff => Me | 32767 & ff,
        pf = (ff, tf) => {
          nf(ff, gf(tf.pointerId), tf.clientX - Cf, tf.clientY - wf, (0, ee.n)(ve(tf), tf.timeStamp))
        };
      ef(window, "pointerdown", (tf => {
        Tf = tf.pointerType, "mouse" === tf.pointerType && tf.target !== ff && If.viewShown() && (0, rI.S)()
      }), Lf), ef(ff, "pointerdown", (ff => {
        "pen" === ff.pointerType && 0 === ff.button && (0, rI.i)() && (0, Ub.s)() && (ff.preventDefault(), (0, re.c)() || (Nf.set(ff.pointerId, {
          x: ff.clientX,
          y: ff.clientY,
          touched: !1
        }), If.touchStarting(), pf(gI.ub.TouchStart, ff)))
      }), {
        passive: !1
      }), ef(window, "pointermove", (ff => {
        Tf = (ff => rf && "touch" === ff.pointerType && 0 === ff.buttons)(ff) ? "mouse" : ff.pointerType, Nf.has(ff.pointerId) && pf(gI.ub.TouchMove, ff), "mouse" !== Tf && Of() && kf(ff, 0, 0)
      }), Lf);
      const Ff = ff => tf => {
        Nf.delete(tf.pointerId) && pf(ff, tf)
      };
      ef(window, "pointerup", Ff(gI.ub.TouchEnd), Lf), ef(window, "pointercancel", Ff(gI.ub.TouchCancel), Lf);
      let Hf = 0,
        ft = !1;
      const tt = () => {
          Hf = 0, ft && If.coverHeld() || (Uf(), If.resized())
        },
        It = () => {
          if (ft && If.coverHeld()) return;
          const ff = If.sizeCanvas();
          null !== ff && (ft = !0, tf(gI.ub.Resize, 0, ff.cssWidth, ff.cssHeight, (0, ee.j)(ff.renderScale))), Uf(), If.resized(), 0 === Hf && (Hf = requestAnimationFrame(tt))
        };
      ef(window, "resize", It, Lf), bf.push(If.watchRenderScale(It)), bf.push((() => {
        cancelAnimationFrame(Hf)
      })), ef(window, "focus", (ff => {
        ff.isTrusted && (tf(gI.ub.Focus, 0, 0, 0, 0), If.viewShown() && (0, rI.S)())
      }), {
        passive: !0
      });
      const bt = () => {
          (0, rI.E)(!1), Qf = 0
        },
        et = () => {
          Mf.clear(), Nf.clear(), Gf.clear()
        };
      let Lt = 0,
        nt = 0;
      ef(window, "blur", (bf => {
        bt(), (0, rI.h)();
        for (const ff of Df.keys()) {
          const tf = ie.get(ff);
          void 0 !== tf && uf.set(ff, tf)
        }
        bf.isTrusted && ((ff => {
          for (const [If, bf] of Nf) tf(gI.ub.TouchCancel, gf(If), bf.x, bf.y, (0, ee.n)(0, ff));
          Nf.clear()
        })(bf.timeStamp), tf(gI.ub.Blur, gI.p.KeepTouches, 0, 0, 0)), af && bf.isTrusted && (we((() => (0, Ub.s)() && If.viewShown()), (() => {
          ff.focus({
            preventScroll: !0
          })
        })), clearTimeout(nt), nt = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ff of Df.values()) sf(bf, ff, 0);
            Xf()
          }
        }), ze)), clearTimeout(Lt), Lt = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Ub.s)() && If.viewShown() && ff.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), bf.push((() => {
        clearTimeout(Lt), clearTimeout(nt), clearTimeout(ue)
      })), ef(window, "mousedown", (tf => {
        af && tf.isTrusted && !document.hasFocus() && (0, Ub.s)() && If.viewShown() && (window.focus(), ff.focus({
          preventScroll: !0
        }))
      }), Lf), ef(document, "visibilitychange", (() => {
        document.hidden ? (tf(gI.ub.Blur, 0, 0, 0, 0), et()) : document.hasFocus() && tf(gI.ub.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), bf.push((0, re.f)((() => {
        bt(), tf(gI.ub.Blur, gI.p.Release, 0, 0, 0), If.keysReleased(), Xf(), Yf = 0, et(), tf(gI.ub.Joystick, 0, 0, 0, 0), document.hasFocus() && tf(gI.ub.Focus, 0, 0, 0, 0)
      })));
      const Et = () => Jf && !(0, rI.i)() ? gI.lc.Lockless : gI.lc.Released,
        dt = () => {
          Ef() && (Pf = !1, yf = !1), tf(gI.ub.PointerLock, Ef() ? gI.lc.Locked : Et(), 0, 0, 0), (0, rI.K)(Ef())
        };
      return ef(document, "pointerlockchange", dt, {
        passive: !0
      }), ef(document, "pointerlockerror", (() => {
        Pf ||= yf, yf = !1, (0, rI.p)()
      }), {
        passive: !0
      }), Jf && bf.push((0, rI.s)((() => {
        tf(gI.ub.PointerLock, Et(), 0, 0, 0)
      }))), It(), tf(document.hasFocus() ? gI.ub.Focus : gI.ub.Blur, 0, 0, 0, 0), dt(), () => {
        for (const ff of bf.splice(0)) ff()
      }
    }
    var pe = If(5437),
      Fe = If(37291),
      He = If(37282),
      fL = If(65);
    const tL = new Map(Te.b.map(((ff, tf) => [ff, tf]))),
      IL = ["jump", "primary-fire", "alt-fire"],
      bL = ["primary-fire", "alt-fire"];

    function eL(ff) {
      return `${fL.e}${ff}`
    }
    const LL = ["forward", "backward", "left", "right", "sprint", "jump"];

    function nL(ff) {
      const tf = [];
      for (const If of ff) {
        const ff = "string" === typeof If ? Te.i[If] : void 0;
        "number" === typeof ff && tf.push(ff)
      }
      return tf
    }
    class EL {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ff, tf] of Object.entries(Te.d)) this.keys.set(ff, tf);
        this.updateKeySets()
      }
      prevents(ff) {
        return this.preventKeys.has(ff)
      }
      moves(ff) {
        return this.movementKeys.has(ff)
      }
      checks(ff, tf) {
        return (tf ? this.checkedDown : this.checkedUp).has(ff)
      }
      sync(ff, tf) {
        for (const [If, bf] of this.keys) {
          const ef = ff(eL(If)),
            Lf = Array.isArray(ef) ? nL(ef) : Te.d[If];
          (Lf.length !== bf.length || Lf.some(((ff, tf) => ff !== bf[tf]))) && this.bind(If, Lf, tf)
        }
      }
      bind(ff, tf, If) {
        const bf = tL.get(ff);
        if (void 0 !== bf) {
          If(gI.ub.Binding, 0, 0, 0, bf | gI.n.Clear << 8);
          for (const Lf of [...tf, ...null !== (ef = Te.h[ff]) && void 0 !== ef ? ef : []]) {
            var ef;
            If(gI.ub.Binding, Lf, 0, 0, bf | gI.n.Add << 8)
          }
          this.keys.set(ff, tf), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const bf of Te.m)
          for (const tf of null !== (ff = this.keys.get(Te.b[bf])) && void 0 !== ff ? ff : []) {
            var ff;
            this.preventKeys.add(tf)
          }
        this.movementKeys.clear();
        for (const bf of LL)
          for (const ff of null !== (tf = this.keys.get(bf)) && void 0 !== tf ? tf : []) {
            var tf;
            this.movementKeys.add(ff)
          }
        for (const [bf, ef] of [
            [this.checkedDown, IL],
            [this.checkedUp, bL]
          ]) {
          bf.clear();
          for (const ff of ef)
            for (const tf of null !== (If = this.keys.get(ff)) && void 0 !== If ? If : []) {
              var If;
              bf.add(tf)
            }
        }
      }
    }
    var aL = If(6968),
      dL = If(40475);
    const cL = "[bloxd-wasm-client]";

    function sL() {
      return "inGame" === Ot.c.get("gameState") && !(0, Le.n)()
    }
    let DL = null;

    function zL(ff, tf) {
      DL && tf.writePendingInput() && DL.push(function(ff, tf) {
        let If = "";
        for (const bf of tf) If += bf.toString(16).padStart(2, "0");
        return If ? `${ff} ${If}` : String(ff)
      }(ff, tf.rings.input.written()))
    }
    const uL = [];

    function XL(ff, tf, If, bf) {
      ff === gI.ab.InputAction && bf === gI.pb && uL.push(tf.getUint32(If, !0))
    }
    var oL = If(42102),
      CL = If(39829);
    const wL = 6e4,
      UL = 3e5;
    var JL = If(5935);
    var rL = If(39919),
      TL = If(42106),
      OL = If(6);

    function kL(ff, tf) {
      const If = OL.pb.encode(tf);
      ! function(ff, tf) {
        let If = tf >= 0 ? 2 * tf : 2 * -tf - 1;
        for (; If >= 128;) ff.push(If % 128 | 128), If = Math.floor(If / 128);
        ff.push(If)
      }(ff, If.length);
      for (const bf of If) ff.push(bf)
    }
    let KL, lL, BL;
    (() => {
      const ff = ["length", 0, 1, 33554432, 67108864, 2, "b", 241, 92, 82, "g", "c", "r", "e", 3, 4, "a", void 0, 121, !1, "d", !0, 232, "resolv", "then", 98, "postCo", "okies", 67, 5, 215, 7, 6, 231, 226, null, 84, 10, 171, 233, 134, 165, 197, "L", 1023, 70, 65536, 55296, 56320, 12, 63, 128, 47, 192, 213, "Invalid byte index", 50, 255, 224, 31, "Invalid continuation byte", 240, 15, 18, "Block ", "image "];

      function tf() {}
      "omvT3X" in tf && function(...tf) {
        function If(...tf) {
          return tf[ff[0]] = ff[2], tf[ff[1]][ff[2]] * ff[4] + (tf[ff[1]][ff[1]] < ff[1] ? ff[3] | tf[ff[1]][ff[1]] : tf[ff[1]][ff[1]])
        }

        function bf(...tf) {
          switch (tf[ff[0]] = ff[2], ((tf[ff[1]] & ff[3]) !== ff[1]) * ff[2] + (tf[ff[1]] < ff[1]) * ff[5]) {
            case ff[1]:
              return [tf[ff[1]] % ff[3], Math.trunc(tf[ff[1]] / ff[4])];
            case ff[2]:
              return [tf[ff[1]] % ff[3] - ff[3], Math.trunc(tf[ff[1]] / ff[4]) + ff[2]];
            case ff[5]:
              return [((tf[ff[1]] + ff[3]) % ff[3] + ff[3]) % ff[3], Math.round(tf[ff[1]] / ff[4])];
            case ff[14]:
              return [tf[ff[1]] % ff[3], Math.trunc(tf[ff[1]] / ff[4])]
          }
        }
        tf[ff[0]] = ff[1], sf(tf[ff[6]] = If([ff[5], ff[15]]), tf[ff[2]] = If([ff[2], ff[5]]), tf[-ff[7]] = tf[ff[6]] + tf[ff[2]], tf[-ff[8]] = tf[-ff[7]] - tf[ff[2]], tf[-ff[9]] = tf[-ff[8]] * ff[5], tf[ff[10]] = tf[-ff[9]] / ff[5], console.log(bf(tf[-ff[7]])), console.log(bf(tf[-ff[8]])), console.log(bf(tf[-ff[9]])), console.log(bf(tf[ff[10]])))
      }();
      const bf = (ff[1], OL[ff[12]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        ef = (ff[1], OL[ff[12]])("QkFCWUxPTg=="),
        Lf = (ff[1], OL[ff[12]])("QW5kZXNpdGU="),
        nf = (ff[1], OL[ff[12]])("U21vb3RoIEdyYW5pdGU="),
        Ef = (ff[1], OL[ff[12]])("RGlvcml0ZQ=="),
        af = async (bf, ef, Lf, nf) => {
          const [{
            clientSideServerUrls: Ef
          }, {
            HttpPayloadType: af,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ff[13]]: df
          }] = await Promise.all([Promise[ff[23] + ff[13]]()[ff[24]](((...bf) => (bf[ff[0]] = ff[1], "_5gKFv" in tf && function(...tf) {
            sf(tf[ff[0]] = ff[1], tf[-ff[22]] = function(...If) {
              return If[ff[0]] = ff[5], tf[ff[2]]({}, If[ff[1]], If[ff[2]])
            }, tf[ff[2]] = function(...If) {
              if (sf(If[ff[0]] = ff[14], If[ff[16]] = {}), If[ff[1]][If[ff[2]] + If[ff[5]]] !== ff[17]) return If[ff[1]][If[ff[2]] + If[ff[5]]];
              if (If[ff[2]] === If[ff[5]]) return ff[21];
              for (If[ff[15]] = ff[1]; If[ff[15]] < If[ff[2]].length; If[ff[15]]++) If[ff[16]][If[ff[2]][If[ff[15]]]] === ff[17] && (If[ff[16]][If[ff[2]][If[ff[15]]]] = ff[1]), If[ff[16]][If[ff[5]][If[ff[15]]]] === ff[17] && (If[ff[16]][If[ff[5]][If[ff[15]]]] = ff[1]), sf(If[ff[16]][If[ff[2]][If[ff[15]]]]++, If[ff[16]][If[ff[5]][If[ff[15]]]]--);
              for (If[-ff[18]] in If[ff[16]])
                if (If[ff[16]][If[-ff[18]]] !== ff[1]) return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19];
              for (If[ff[20]] = ff[2]; If[ff[20]] < If[ff[2]].length; If[ff[20]]++)
                if (tf[ff[2]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(ff[1], If[ff[20]])) && tf[ff[2]](If[ff[1]], If[ff[2]].substr(If[ff[20]]), If[ff[5]].substr(If[ff[20]])) || tf[ff[2]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(If[ff[5]].length - If[ff[20]])) && tf[ff[2]](If[ff[1]], If[ff[2]].substr(If[ff[20]]), If[ff[5]].substr(ff[1], If[ff[5]].length - If[ff[20]]))) return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[21], ff[21];
              return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19]
            }, console.log(tf[-ff[22]]))
          }(), If(1387)))), Promise[ff[23] + ff[13]]()[ff[24]](((...bf) => (bf[ff[0]] = ff[1], "LwesjE" + ff[10] in tf && function(...tf) {
            function If(...tf) {
              return tf[ff[0]] = ff[2], tf[ff[1]][ff[2]] * ff[4] + (tf[ff[1]][ff[1]] < ff[1] ? ff[3] | tf[ff[1]][ff[1]] : tf[ff[1]][ff[1]])
            }

            function bf(...tf) {
              switch (tf[ff[0]] = ff[2], ((tf[ff[1]] & ff[3]) !== ff[1]) * ff[2] + (tf[ff[1]] < ff[1]) * ff[5]) {
                case ff[1]:
                  return [tf[ff[1]] % ff[3], Math.trunc(tf[ff[1]] / ff[4])];
                case ff[2]:
                  return [tf[ff[1]] % ff[3] - ff[3], Math.trunc(tf[ff[1]] / ff[4]) + ff[2]];
                case ff[5]:
                  return [((tf[ff[1]] + ff[3]) % ff[3] + ff[3]) % ff[3], Math.round(tf[ff[1]] / ff[4])];
                case ff[14]:
                  return [tf[ff[1]] % ff[3], Math.trunc(tf[ff[1]] / ff[4])]
              }
            }
            tf[ff[0]] = ff[1], sf(tf[ff[16]] = If([ff[5], ff[15]]), tf[ff[6]] = If([ff[2], ff[5]]), tf[ff[11]] = tf[ff[16]] + tf[ff[6]], tf[ff[14]] = tf[ff[11]] - tf[ff[6]], tf[ff[15]] = tf[ff[14]] * ff[5], tf[ff[25]] = tf[ff[15]] / ff[5], console.log(bf(tf[ff[11]])), console.log(bf(tf[ff[14]])), console.log(bf(tf[ff[15]])), console.log(bf(tf[ff[25]])))
          }(), If(1303))))]), Df = Ef.getHttpUrlFromWebSocketUrl(bf.endpoint), zf = bf[ff[26] + ff[27]] === ff[35] ? ff[17] : await bf[ff[26] + ff[27]]();
          await df("" + Df + ef, Lf, {
            retries: nf
          }, af.blob, zf)
        };
      KL = async (If, bf) => {
        const ef = function(ff, tf, If, bf) {
          const ef = [];
          kL(ef, ff), kL(ef, tf), kL(ef, If);
          for (const Lf of bf) ef.push(Lf);
          return ef
        }(If.game, If.lobby, If.sessionId, bf);
        try {
          function nf(...tf) {
            sf(tf[ff[0]] = ff[1], tf[ff[16]] = function(...If) {
              return If[ff[0]] = ff[5], tf[ff[6]]({}, If[ff[1]], If[ff[2]])
            }, tf[ff[6]] = function(...If) {
              if (sf(If[ff[0]] = ff[14], If[ff[16]] = {}), If[ff[1]][If[ff[2]] + If[ff[5]]] !== ff[17]) return If[ff[1]][If[ff[2]] + If[ff[5]]];
              if (If[ff[2]] === If[ff[5]]) return ff[21];
              for (If[ff[28]] = ff[1]; If[ff[28]] < If[ff[2]].length; If[ff[28]]++) If[ff[16]][If[ff[2]][If[ff[28]]]] === ff[17] && (If[ff[16]][If[ff[2]][If[ff[28]]]] = ff[1]), If[ff[16]][If[ff[5]][If[ff[28]]]] === ff[17] && (If[ff[16]][If[ff[5]][If[ff[28]]]] = ff[1]), sf(If[ff[16]][If[ff[2]][If[ff[28]]]]++, If[ff[16]][If[ff[5]][If[ff[28]]]]--);
              for (If[ff[29]] in If[ff[16]])
                if (If[ff[16]][If[ff[29]]] !== ff[1]) return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19];
              for (If[ff[20]] = ff[2]; If[ff[20]] < If[ff[2]].length; If[ff[20]]++)
                if (tf[ff[6]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(ff[1], If[ff[20]])) && tf[ff[6]](If[ff[1]], If[ff[2]].substr(If[ff[20]]), If[ff[5]].substr(If[ff[20]])) || tf[ff[6]](If[ff[1]], If[ff[2]].substr(ff[1], If[ff[20]]), If[ff[5]].substr(If[ff[5]].length - If[ff[20]])) && tf[ff[6]](If[ff[1]], If[ff[2]].substr(If[ff[20]]), If[ff[5]].substr(ff[1], If[ff[5]].length - If[ff[20]]))) return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[21], ff[21];
              return If[ff[1]][If[ff[2]] + If[ff[5]]] = ff[19], ff[19]
            }, console.log(tf[ff[16]]))
          }
          "acjn_d" in tf && nf(), await af(If, "/persisted/keep-alive", {
            type: "ks",
            data: ef
          }, ff[14])
        } catch (Lf) {
          console.warn(Lf)
        }
      };
      const df = (...tf) => (tf[ff[0]] = ff[5], Object.getOwnPropertyDescriptor(tf[ff[1]], tf[ff[2]]));

      function sf() {
        sf = function() {}
      }
      lL = () => {
        if ((ff[1], OL.M)(), df(navigator, bf) !== ff[17]) return Lf;
        if (df(window, ef) === ff[17]) {
          function If(...tf) {
            sf(tf[ff[0]] = ff[1], tf[ff[16]] = function(...If) {
              return sf(If[ff[0]] = ff[14], If[ff[14]] = {}), If[ff[5]].length !== If[ff[1]].length + If[ff[2]].length ? ff[19] : tf[ff[30]](If[ff[1]], If[ff[2]], If[ff[5]], ff[1], ff[1], ff[1], If[ff[14]])
            }, tf[ff[30]] = function(...If) {
              return sf(If[ff[0]] = ff[31], If[ff[31]] = ff[19]), If[ff[29]] >= If[ff[5]].length ? ff[21] : If[ff[32]]["" + If[ff[14]] + If[ff[15]] + If[ff[29]]] !== ff[17] ? If[ff[32]]["" + If[ff[14]] + If[ff[15]] + If[ff[29]]] : (If[ff[5]][If[ff[29]]] === If[ff[1]][If[ff[14]]] && If[ff[5]][If[ff[29]]] === If[ff[2]][If[ff[15]]] ? If[ff[31]] = tf[ff[30]](If[ff[1]], If[ff[2]], If[ff[5]], If[ff[14]] + ff[2], If[ff[15]], If[ff[29]] + ff[2], If[ff[32]]) || tf[ff[30]](If[ff[1]], If[ff[2]], If[ff[5]], If[ff[14]], If[ff[15]] + ff[2], If[ff[29]] + ff[2], If[ff[32]]) : If[ff[5]][If[ff[29]]] === If[ff[1]][If[ff[14]]] ? If[ff[31]] = tf[ff[30]](If[ff[1]], If[ff[2]], If[ff[5]], If[ff[14]] + ff[2], If[ff[15]], If[ff[29]] + ff[2], If[ff[32]]) : If[ff[5]][If[ff[29]]] === If[ff[2]][If[ff[15]]] && (If[ff[31]] = tf[ff[30]](If[ff[1]], If[ff[2]], If[ff[5]], If[ff[14]], If[ff[15]] + ff[2], If[ff[29]] + ff[2], If[ff[32]])), If[ff[32]]["" + If[ff[14]] + If[ff[15]] + If[ff[29]]] = If[ff[31]], If[ff[31]])
            }, console.log(tf[ff[16]]))
          }
          return "G7uMrX4" in tf && If(), nf
        }
        return Ef
      }, BL = async bf => {
        "pDH2YA" in tf && function(...tf) {
          sf(tf[ff[0]] = ff[1], tf[ff[16]] = function(...tf) {
            for (sf(tf[ff[0]] = ff[2], tf[ff[2]] = tf[ff[1]].length, tf[ff[6]] = [], tf[-ff[33]] = ff[1]), tf[ff[20]] = ff[1]; tf[ff[20]] < tf[ff[2]]; tf[ff[20]]++) tf[ff[6]].push(tf[ff[20]] !== ff[1] && tf[ff[1]][tf[ff[20]]] > tf[ff[1]][tf[ff[20]] - ff[2]] ? tf[ff[6]][tf[ff[20]] - ff[2]] + ff[2] : ff[2]);
            for (tf[ff[13]] = tf[ff[2]] - ff[2]; tf[ff[13]] >= ff[1]; tf[ff[13]]--) tf[ff[13]] !== tf[ff[2]] - ff[2] && tf[ff[1]][tf[ff[13]]] > tf[ff[1]][tf[ff[13]] + ff[2]] && (tf[ff[6]][tf[ff[13]]] = Math.max(tf[ff[6]][tf[ff[13]]], tf[ff[6]][tf[ff[13]] + ff[2]] + ff[2])), tf[-ff[33]] += tf[ff[6]][tf[ff[13]]];
            return tf[-ff[33]]
          }, console.log(tf[ff[16]]))
        }();
        try {
          const ef = lL(),
            {
              retryTransientHttpFailures: nf
            } = await Promise[ff[23] + ff[13]]()[ff[24]](((...bf) => (bf[ff[0]] = ff[1], "T1c0wR" + ff[43] in tf && function(...tf) {
              function If() {}
              tf[ff[0]] = ff[1], sf(tf[-ff[38]] = function(...tf) {
                for (sf(tf[ff[0]] = ff[5], tf[ff[5]] = ff[1], tf[ff[36]] = ff[1], tf[ff[11]] = new If(ff[1]), tf[ff[29]] = tf[ff[11]], tf[-ff[34]] = tf[ff[1]], tf[ff[31]] = tf[ff[2]]); tf[-ff[34]] !== ff[35] || tf[ff[31]] !== ff[35];) sf(tf[ff[36]] = (tf[-ff[34]] ? tf[-ff[34]].val : ff[1]) + (tf[ff[31]] ? tf[ff[31]].val : ff[1]) + tf[ff[5]], tf[ff[5]] = Math.floor(tf[ff[36]] / ff[37]), tf[ff[29]].next = new If(tf[ff[36]] % ff[37]), tf[ff[29]] = tf[ff[29]].next, tf[-ff[34]] = tf[-ff[34]] ? tf[-ff[34]].next : ff[35], tf[ff[31]] = tf[ff[31]] ? tf[ff[31]].next : ff[35]);
                return tf[ff[5]] && (tf[ff[29]].next = new If(tf[ff[5]])), tf[ff[11]].next
              }, console.log(tf[-ff[38]]))
            }(), If(2193))));
          await nf(ff[64] + ff[65] + "post", ((...If) => (If[ff[0]] = ff[1], "yA8X9a" in tf && function(...tf) {
            sf(tf[ff[0]] = ff[1], tf[ff[42]] = function(If, bf) {
              var ef, Lf = [];
              return sf(ef = If.length, If.sort(((ff, tf) => ff - tf)), tf[ff[39]](Lf, [], ff[1], ef, If, bf)), Lf
            }, tf[ff[39]] = function(...If) {
              if (sf(If[ff[0]] = ff[32], If[-ff[41]] = ff[35]), !(If[ff[29]] < ff[1])) {
                if (If[ff[29]] === ff[1]) return If[ff[1]].push(If[ff[2]]);
                for (If[-ff[40]] = If[ff[5]]; If[-ff[40]] < If[ff[14]] && !(If[ff[15]][If[-ff[40]]] > If[ff[29]]); If[-ff[40]]++) If[-ff[40]] > If[ff[5]] && If[ff[15]][If[-ff[40]]] === If[ff[15]][If[-ff[40]] - ff[2]] || sf(If[-ff[41]] = Array.from(If[ff[2]]), If[-ff[41]].push(If[ff[15]][If[-ff[40]]]), tf[ff[39]](If[ff[1]], If[-ff[41]], If[-ff[40]] + ff[2], If[ff[14]], If[ff[15]], If[ff[29]] - If[ff[15]][If[-ff[40]]]))
              }
            }, console.log(tf[ff[42]]))
          }(), af(bf, "/images/" + ef + ".png", {
            block: ef
          }, ff[1]))), 8e3)
        } catch (Lf) {
          function df() {
            ! function(...tf) {
              function If(...tf) {
                for (sf(tf[ff[0]] = ff[2], tf[ff[2]] = [], tf[ff[5]] = ff[1], tf[ff[14]] = tf[ff[1]].length, tf[ff[20]] = ff[17], tf[ff[13]] = ff[17]); tf[ff[5]] < tf[ff[14]];) sf(tf[ff[20]] = tf[ff[1]].charCodeAt(tf[ff[5]]++), tf[ff[20]] >= ff[47] && tf[ff[20]] <= 56319 && tf[ff[5]] < tf[ff[14]] ? (tf[ff[13]] = tf[ff[1]].charCodeAt(tf[ff[5]]++), (64512 & tf[ff[13]]) == ff[48] ? tf[ff[2]].push(((tf[ff[20]] & ff[44]) << ff[37]) + (tf[ff[13]] & ff[44]) + ff[46]) : (tf[ff[2]].push(tf[ff[20]]), tf[ff[5]]--)) : tf[ff[2]].push(tf[ff[20]]));
                return tf[ff[2]]
              }

              function bf(...tf) {
                if (tf[ff[0]] = ff[2], tf[ff[1]] >= ff[47] && tf[ff[1]] <= 57343) throw Error("Lone surrogate U+" + tf[ff[1]].toString(16).toUpperCase() + " is not a scalar value")
              }

              function ef(...If) {
                return If[ff[0]] = ff[5], tf[ff[2]](If[ff[1]] >> If[ff[2]] & ff[50] | ff[51])
              }

              function Lf(...If) {
                return If[ff[0]] = ff[2], (4294967168 & If[ff[1]]) == ff[1] ? tf[ff[2]](If[ff[1]]) : (If[ff[16]] = "", (4294965248 & If[ff[1]]) == ff[1] ? If[ff[16]] = tf[ff[2]](If[ff[1]] >> ff[32] & ff[59] | ff[53]) : (4294901760 & If[ff[1]]) == ff[1] ? sf(bf(If[ff[1]]), If[ff[16]] = tf[ff[2]](If[ff[1]] >> ff[49] & ff[62] | ff[58]), If[ff[16]] += ef(If[ff[1]], ff[32])) : (4292870144 & If[ff[1]]) == ff[1] && sf(If[ff[16]] = tf[ff[2]](If[ff[1]] >> ff[63] & ff[31] | ff[61]), If[ff[16]] += ef(If[ff[1]], ff[49]), If[ff[16]] += ef(If[ff[1]], ff[32])), If[ff[16]] += tf[ff[2]](If[ff[1]] & ff[50] | ff[51]), If[ff[16]])
              }

              function nf() {
                var If;
                if (tf[ff[6]] >= tf[-ff[54]]) throw Error(ff[55]);
                if (sf(If = tf[ff[15]][tf[ff[6]]] & ff[57], tf[ff[6]]++), (If & ff[53]) == ff[51]) return If & ff[50];
                throw Error(ff[60])
              }

              function Ef(...If) {
                if (sf(If[ff[0]] = ff[1], If[ff[56]] = ff[17], If[ff[2]] = ff[17], If[ff[39]] = ff[17], If[ff[20]] = ff[17], If[ff[15]] = ff[17]), tf[ff[6]] > tf[-ff[54]]) throw Error(ff[55]);
                if (tf[ff[6]] == tf[-ff[54]]) return ff[19];
                if (sf(If[ff[56]] = tf[ff[15]][tf[ff[6]]] & ff[57], tf[ff[6]]++), (If[ff[56]] & ff[51]) == ff[1]) return If[ff[56]];
                if ((If[ff[56]] & ff[58]) == ff[53]) {
                  if (sf(If[ff[2]] = nf(), If[ff[15]] = (If[ff[56]] & ff[59]) << ff[32] | If[ff[2]]), If[ff[15]] >= ff[51]) return If[ff[15]];
                  throw Error(ff[60])
                }
                if ((If[ff[56]] & ff[61]) == ff[58]) {
                  if (sf(If[ff[2]] = nf(), If[ff[39]] = nf(), If[ff[15]] = (If[ff[56]] & ff[62]) << ff[49] | If[ff[2]] << ff[32] | If[ff[39]]), If[ff[15]] >= 2048) return bf(If[ff[15]]), If[ff[15]];
                  throw Error(ff[60])
                }
                if ((248 & If[ff[56]]) == ff[61] && (sf(If[ff[2]] = nf(), If[ff[39]] = nf(), If[ff[20]] = nf(), If[ff[15]] = (If[ff[56]] & ff[31]) << ff[63] | If[ff[2]] << ff[49] | If[ff[39]] << ff[32] | If[ff[20]]), If[ff[15]] >= ff[46] && If[ff[15]] <= 1114111)) return If[ff[15]];
                throw Error("Invalid UTF-8 detected")
              }
              sf(tf[ff[0]] = ff[2], tf[ff[2]] = String.fromCharCode), sf(tf[ff[15]] = ff[17], tf[-ff[54]] = ff[17], tf[ff[6]] = ff[17]), sf(tf[ff[1]].version = "3.0.0", tf[ff[1]].encode = function(...tf) {
                for (sf(tf[ff[0]] = ff[2], tf[-ff[52]] = If(tf[ff[1]]), tf[ff[6]] = tf[-ff[52]].length, tf[ff[11]] = -ff[2], tf[ff[20]] = ff[17], tf[ff[13]] = ""); ++tf[ff[11]] < tf[ff[6]];) sf(tf[ff[20]] = tf[-ff[52]][tf[ff[11]]], tf[ff[13]] += Lf(tf[ff[20]]));
                return tf[ff[13]]
              }, tf[ff[1]].decode = function(...bf) {
                for (sf(bf[ff[0]] = ff[2], tf[ff[15]] = If(bf[ff[1]]), tf[-ff[54]] = tf[ff[15]].length, tf[ff[6]] = ff[1], bf[ff[2]] = [], bf[ff[6]] = ff[17]);
                  (bf[ff[6]] = Ef()) !== ff[19];) bf[ff[2]].push(bf[ff[6]]);
                return function(...If) {
                  for (sf(If[ff[0]] = ff[2], If[-ff[45]] = If[ff[1]].length, If[ff[5]] = -ff[2], If[ff[11]] = ff[17], If[ff[15]] = ""); ++If[ff[5]] < If[-ff[45]];) If[ff[11]] = If[ff[1]][If[ff[5]]], If[ff[11]] > 65535 && sf(If[ff[11]] -= ff[46], If[ff[15]] += tf[ff[2]](If[ff[11]] >>> ff[37] & ff[44] | ff[47]), If[ff[11]] = ff[48] | If[ff[11]] & ff[44]), If[ff[15]] += tf[ff[2]](If[ff[11]]);
                  return If[ff[15]]
                }(bf[ff[2]])
              })
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }
          "AkW2xm" + ff[43] in tf && df(), console.error(ff[64] + ff[65] + "post failed:", Lf)
        }
      }
    })();
    var QL = If(42040);
    const YL = 1e3 * QL.c.seatReservationSeconds - 3e3;
    class AL {
      constructor(ff) {
        var tf, If, bf, ef;
        let Lf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (tf = Lf.wallNow) && void 0 !== tf ? tf : Date.now, this.monoNow = null !== (If = Lf.monoNow) && void 0 !== If ? If : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (bf = Lf.sleep) && void 0 !== bf ? bf : sI.c, this.follow = new cI.b(Lf.signal);
        const nf = null !== (ef = Lf.fetch) && void 0 !== ef ? ef : fetch;
        this.seat = (0, Yb.h)(ff.endpoint, ff.roomName, ff.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ff, tf) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), nf(ff, tf)),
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
      async take(ff) {
        if ("rematched" === this.use) return;
        (0, cI.s)(ff);
        const tf = "pending" !== this.request,
          If = () => {
            this.abort((0, cI.f)(ff))
          };
        let bf;
        null === ff || void 0 === ff || ff.addEventListener("abort", If, {
          once: !0
        });
        try {
          bf = await this.seat
        } catch (ef) {
          if ((0, cI.s)(ff), !tf) throw ef;
          return void(this.use = "lost")
        } finally {
          null === ff || void 0 === ff || ff.removeEventListener("abort", If)
        }
        if ((0, cI.s)(ff), !(this.ageMs() > YL)) return this.use = "taken", bf;
        this.use = "renewed"
      }
      async reserveInstead(ff, tf) {
        try {
          return await ff()
        } catch (If) {
          const ef = this.holdLeftMs();
          if (!(If instanceof Dt.m) || If.code !== bf.c.duplicateLobbyNameError.code || 0 === ef) throw If;
          return await this.sleep(ef + 500, tf), ff()
        }
      }
      release() {
        const {
          request: ff,
          use: tf
        } = this, If = this.holdsNoSeat();
        return this.abort(), "taken" === tf || If ? null : {
          unused: "unused" === tf ? "abandoned" : tf,
          answered: "answered" === ff,
          yV: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ff;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const tf = null !== (ff = this.answeredAt) && void 0 !== ff ? ff : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          If = Math.max(this.wallNow() - tf.wall, this.monoNow() - tf.mono);
        return Math.max(0, 1e3 * QL.c.seatReservationSeconds - If)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ff) {
        (0, cI.j)(this.follow.controller, ff)
      }
    }
    var SL = If(39544),
      VL = If(42110);
    const jL = [0, 1e3, 4e3],
      RL = jL.length,
      PL = new Uint8Array(0);
    class yL {
      constructor(ff) {
        if (this.options = ff, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ff.module) return this.stopped = !0, void ff.fail("no wasm module for the meshing workers");
        ff.loadWorkers().then((ff => {
          if (this.stopped) return;
          const {
            count: tf
          } = ff;
          this.workers = ff;
          for (let If = 0; If < tf; If++) this.slots.push({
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
          for (let If = 0; If < tf; If++) this.start(If)
        }), (ff => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ff))
        }))
      }
      take(ff, tf, If) {
        const bf = this.slots[tf];
        if (ff === gI.Md.Retire) return void(bf && !bf.gone && (this.endWorker(tf), bf.started = !1, this.giveUp(tf, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const ef = null === bf || void 0 === bf ? void 0 : bf.worker;
        if (!ef || !bf.started) return;
        const Lf = If.byteLength;
        let nf = null;
        ff === gI.Md.Mesh && bf.heapRetries > 0 && (bf.heapRetries--, nf = this.pooled(Lf, !0)), nf ??= this.buffer(Lf), new Uint8Array(nf, 0, Lf).set(If), ef.postMessage({
          type: "job",
          kind: ff,
          bytes: nf,
          len: Lf
        }, [nf])
      }
      takeFailedMeshJobs() {
        const ff = this.failedJobs;
        return this.failedJobs = 0, ff
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ff = 0; ff < this.slots.length; ff++) {
          const tf = this.slots[ff];
          hL(tf), tf.startsWithoutResult = 0, tf.trapsWithoutResult = 0, null !== tf.worker && (this.endWorker(ff), this.tellLost(ff))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ff = 0; ff < this.slots.length; ff++) this.start(ff)
        }
      }
      stop() {
        this.stopped = !0;
        for (const tf of this.slots) {
          var ff;
          mL(tf), hL(tf), null === (ff = tf.worker) || void 0 === ff || ff.terminate(), tf.worker = null, tf.started = !1
        }
      }
      start(ff) {
        const tf = this.slots[ff];
        hL(tf);
        const {
          module: If
        } = this.options, {
          workers: bf
        } = this;
        if (this.stopped || this.resting || tf.gone || null === If || null === bf) return;
        if (tf.startsWithoutResult >= RL) return void this.giveUp(ff, `failed to start ${RL} times in a row`, "no meshing worker would start");
        let ef;
        tf.startsWithoutResult++;
        try {
          ef = bf.create()
        } catch (Lf) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ff} did not start`, Lf), void this.failStart(ff, `it did not start: ${(0,SL.f)(Lf)}`)
        }
        tf.worker = ef, ef.onmessage = If => {
          let {
            data: bf
          } = If;
          tf.worker === ef && this.onReply(ff, bf)
        }, ef.onmessageerror = () => {
          tf.worker === ef && this.lose(ff, "a reply could not be read")
        }, ef.onerror = If => {
          If.preventDefault(), tf.worker === ef && this.lose(ff, If.message || "its script failed")
        };
        try {
          ef.postMessage({
            type: "start",
            module: If,
            maxKeptLightStates: bf.maxKeptLightStates
          })
        } catch (Lf) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ff} could not be sent the module`, Lf), ef.terminate(), tf.worker = null, void this.failStart(ff, `it could not be sent the module: ${(0,SL.f)(Lf)}`)
        }
        tf.watch = new VL.k(VL.d, (tf => {
          this.lose(ff, (0, VL.o)(tf), (() => {
            this.options.onStartTimeout(tf)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ff, tf) {
        const If = this.slots[ff];
        switch (tf.type) {
          case "started":
            mL(If), If.started = !0, this.options.write(0, gI.Ld.WorkerStarted, 0, ff, 0, PL);
            break;
          case "lost":
            this.lose(ff, tf.reason);
            break;
          case "memory":
            var bf, ef;
            null === (bf = (ef = this.options).onMemoryStats) || void 0 === bf || bf.call(ef, ff, tf.stats);
            break;
          case "result": {
            const bf = tf.status === gI.yb.Trapped;
            if (0 !== tf.jobId) {
              if (bf) this.countFailedJob(tf.outOfMemory, "light_trap", tf.trap);
              else if (If.startsWithoutResult = 0, If.trapsWithoutResult = 0, tf.status === gI.yb.Refused) {
                const If = function(ff) {
                  if (ff.byteLength < 32) return "(no reason)";
                  const tf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength),
                    If = Math.min(tf.getUint32(28, !0), ff.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ff.subarray(32, 32 + If)).slice(0, 200)
                }(new Uint8Array(tf.bytes, 0, tf.len));
                this.countFailedJob(fb.c.test(If), "light_refused_input", If), this.logRefusal(ff, If)
              }
              tf.status === gI.yb.HeapRefused && (If.heapRetries = Math.min(If.heapRetries + 1, 4), this.logHeapRefusal(ff))
            }
            if (this.options.write(tf.jobId, gI.Ld.JobResult, tf.status, ff, tf.workerUs, new Uint8Array(tf.bytes, 0, tf.len)), this.recycle(tf.bytes), tf.spare && this.recycle(tf.spare), !bf) break;
            if (If.startsWithoutResult = 0, 0 === tf.jobId) {
              this.lose(ff, `the tables trapped its wasm: ${tf.trap}`);
              break
            }
            If.trapsWithoutResult++;
            const ef = If.trapsWithoutResult > 6;
            If.gone ||= ef, this.lose(ff, `a job trapped its wasm: ${tf.trap}`), ef && this.giveUp(ff, `trapped ${If.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ff, tf, If) {
        if (ff) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(tf) || (this.faultsReported.add(tf), this.options.onLightFault(tf, If));
        this.failedJobs++
      }
      logRefusal(ff, tf) {
        var If;
        !this.refusals.has(tf) && this.refusals.size >= 16 && (tf = "(other reasons)");
        const bf = (null !== (If = this.refusals.get(tf)) && void 0 !== If ? If : 0) + 1;
        this.refusals.set(tf, bf), (0, jb.n)(bf) && console.warn(`[bloxd-wasm-client] meshing worker ${ff} refused a chunk (${bf} so far for this reason): ${tf}`)
      }
      logHeapRefusal(ff) {
        this.heapRefusals++, (0, jb.n)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ff} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ff, tf, If) {
        const bf = this.slots[ff];
        if (hL(bf), bf.gone = !0, bf.goneFor = {
            why: tf,
            failure: If
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ff} ${tf}: giving up on it`), this.slots.every((ff => ff.gone))) {
          this.stop();
          const ff = new Set(this.slots.map((ff => {
              var tf;
              return null === (tf = ff.goneFor) || void 0 === tf ? void 0 : tf.failure
            }))),
            tf = this.slots.map(((ff, tf) => {
              var If, bf;
              return `worker ${tf} ${null!==(If=null===(bf=ff.goneFor)||void 0===bf?void 0:bf.why)&&void 0!==If?If:"went"}`
            })),
            ef = 1 === ff.size ? If : `no meshing worker is left (${tf.join(", ")})`;
          this.options.fail(null === bf.lastLoss ? ef : `${ef} (last loss: ${bf.lastLoss})`)
        }
      }
      lose(ff, tf, If) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ff} was lost: ${tf}`), this.endWorker(ff), this.slots[ff].lastLoss = tf, this.stopped || (If ? If() : this.options.onWorkerLost(tf), this.tellLost(ff), this.restart(ff))
      }
      failStart(ff, tf) {
        this.slots[ff].lastLoss = tf, this.options.onWorkerLost(tf), this.restart(ff)
      }
      restart(ff) {
        const tf = this.slots[ff],
          If = tf.startsWithoutResult,
          bf = If < jL.length ? jL[If] : 0;
        0 !== bf ? tf.restartTimer = setTimeout((() => {
          tf.restartTimer = null, this.start(ff)
        }), bf) : this.start(ff)
      }
      endWorker(ff) {
        var tf, If, bf;
        const ef = this.slots[ff];
        mL(ef), null === (tf = ef.worker) || void 0 === tf || tf.terminate(), ef.worker = null, ef.heapRetries = 0, null === (If = (bf = this.options).onMemoryGone) || void 0 === If || If.call(bf, ff)
      }
      tellLost(ff) {
        const tf = this.slots[ff];
        tf.started && (tf.started = !1, this.options.write(0, gI.Ld.WorkerLost, 0, ff, 0, PL))
      }
      buffer(ff) {
        var tf;
        return null !== (tf = this.pooled(ff)) && void 0 !== tf ? tf : new ArrayBuffer(Math.max(16384, ff))
      }
      pooled(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = -1;
        for (let ef = 0; ef < this.pool.length; ef++) {
          const bf = this.pool[ef].byteLength;
          bf >= ff && (If < 0 || (tf ? bf > this.pool[If].byteLength : bf < this.pool[If].byteLength)) && (If = ef)
        }
        if (If < 0) return null;
        const bf = this.pool[If];
        return this.pool[If] = this.pool[this.pool.length - 1], this.pool.pop(), bf
      }
      recycle(ff) {
        this.pool.length < 4 * this.slots.length && ff.byteLength > 0 && ff.byteLength <= 1048576 && this.pool.push(ff)
      }
    }

    function mL(ff) {
      var tf;
      null === (tf = ff.watch) || void 0 === tf || tf.cancel(), ff.watch = null
    }

    function hL(ff) {
      null !== ff.restartTimer && (clearTimeout(ff.restartTimer), ff.restartTimer = null)
    }
    var vL = If(39826),
      NL = If(39845),
      GL = If(42113),
      ZL = If(42117),
      xL = (If(39873), If(39580)),
      iL = If(42122),
      ML = If(39944);

    function WL(ff) {
      const tf = new Uint8Array(ff.length >> 2);
      for (let If = 0; If < tf.length; If++) tf[If] = ff[4 * If + 3];
      return tf
    }
    async function qL(ff) {
      const tf = await (0, iL.j)(ff);
      try {
        const {
          width: ff,
          height: If,
          pixels: bf
        } = (0, ML.s)(tf);
        return {
          width: ff,
          height: If,
          alpha: WL(bf)
        }
      } finally {
        tf.close()
      }
    }
    class gL {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qL;
        this.session = ff, this.sources = tf, this.warn = If, this.load = bf, this.nextPoll = 0, this.Cz = !1, this.warned = new Set
      }
      drain(ff) {
        if (ff < this.nextPoll) return;
        this.nextPoll = ff + 250;
        const tf = this.session.sunShadowWantedTextures();
        if (tf)
          for (let If = 0; If + 1 < tf.length; If += 2) this.hand(tf[If], tf[If + 1]);
        for (const If of this.session.takeSunShadowWarnings()) this.warn(If)
      }
      dispose() {
        this.Cz = !0
      }
      async hand(ff, tf) {
        var If, bf, ef, Lf, nf;
        let Ef, af = null;
        try {
          if (af = await this.sources.blockImageUrl(ff), null === af) throw new Error(`block image ${ff} has no URL`);
          Ef = await this.load(af)
        } catch (sf) {
          var df;
          const tf = null !== (df = af) && void 0 !== df ? df : `block image ${ff}`;
          this.warned.has(tf) || (this.warned.add(tf), this.warn(`sun shadow plane texture ${tf} didn't load: its blocks cast no shadow`, sf))
        }
        this.Cz || this.session.setSunShadowTexture(ff, tf, null !== (If = null === (bf = Ef) || void 0 === bf ? void 0 : bf.width) && void 0 !== If ? If : 0, null !== (ef = null === (Lf = Ef) || void 0 === Lf ? void 0 : Lf.height) && void 0 !== ef ? ef : 0, null === (nf = Ef) || void 0 === nf ? void 0 : nf.alpha)
      }
    }
    var pL = If(39699),
      FL = If(39929),
      HL = If(42163),
      fn = If(42165),
      tn = If(39934),
      In = If(39941),
      bn = If(37467),
      en = If(37222),
      Ln = If(2164);
    const nn = 33177600,
      En = 3e4;
    let an = !1;

    function dn(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: ef = 1,
        type: Lf = "image/png",
        quality: nf
      } = bf;
      return ff.qs() ? an ? Promise.reject(new Error("A screenshot is already being taken")) : (an = !0, new Promise(((bf, Ef) => {
        let af, df = 2,
          sf = null;
        const Df = () => {
          var tf;
          an = !1, null === (tf = sf) || void 0 === tf || tf(), clearTimeout(af);
          try {
            ff.restoreSize()
          } catch (If) {
            console.error("A screenshot couldn't size the canvas back", If)
          }
        };
        af = setTimeout((() => {
          Df(), Ef(new Error("No frame was drawn to capture"))
        }), En);
        try {
          const bf = function(ff, tf, If) {
            const bf = Math.max(1, ff),
              ef = Math.max(1, tf),
              Lf = Math.min(1, If / Math.max(bf, ef), Math.sqrt(nn / (bf * ef)));
            return {
              width: Math.max(1, Math.floor(bf * Lf)),
              height: Math.max(1, Math.floor(ef * Lf))
            }
          }(tf, If, ff.maxTextureSize);
          ff.resize(bf.width, bf.height, ef * bf.width / Math.max(1, tf))
        } catch (zf) {
          return Df(), void Ef(zf)
        }
        sf = ff.onFrameDrawn((() => {
          if (df--, df > 0) return;
          const {
            canvas: tf
          } = ff, If = {
            width: tf.width,
            height: tf.height
          };
          try {
            "toBlob" in tf ? tf.toBlob((ff => {
              ff ? bf({
                blob: ff,
                ...If
              }) : Ef(new Error("The canvas gave no image"))
            }), Lf, nf) : tf.convertToBlob({
              type: Lf,
              quality: nf
            }).then((ff => {
              bf({
                blob: ff,
                ...If
              })
            }), Ef)
          } catch (zf) {
            Ef(zf)
          } finally {
            Df()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const cn = 8192,
      sn = new Set;
    const Dn = new Set([...en.d, "sceneDownload"]);

    function zn(ff) {
      return {
        tools: Dn,
        async downloadScene(tf, If) {
          let {
            width: bf,
            height: ef,
            colouring: Lf
          } = If;
          "screenshot" === tf && null === Lf ? await async function(ff, tf, If) {
            try {
              const bf = await dn(ff, tf, If);
              (0, Ln.c)(bf.blob, `bloxd-screenshot-${bf.width}x${bf.height}-${Date.now()}.png`)
            } catch (bf) {
              console.error("Error taking screenshot:", bf)
            }
          }(ff, bf, ef): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (tf, If, bf) => dn(ff, tf, If, bf),
        snapshotNextFrame: () => function(ff) {
          return ff.qs() ? new Promise(((tf, If) => {
            let bf;
            const ef = ff.onFrameDrawn((() => {
              ef(), clearTimeout(bf), createImageBitmap(ff.canvas).then(tf, If)
            }));
            bf = setTimeout((() => {
              ef(), If(new Error("No frame was drawn to take"))
            }), En)
          })) : Promise.reject(new Error("No game is drawing"))
        }(ff)
      }
    }
    var un = If(39740),
      Xn = If(42015);
    const Cn = [1e3, 4e3],
      wn = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Un(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wn,
        If = 0,
        bf = !1,
        ef = null,
        Lf = () => {};
      const nf = () => {
        const tf = new AbortController;
        ef = tf, ff.showScreen(tf.signal).then((ff => {
          tf.signal.aborted || (ef === tf && (ef = null), bf ||= !ff, Lf())
        }))
      };
      let Ef = 0;
      try {
        for (; Ef < tf.length;) {
          null === ef && nf();
          const af = new AbortController;
          if (Lf = () => {
              af.abort()
            }, await ff.sleep(tf[Ef], af.signal), bf) return {
            picked: null,
            tries: If,
            gaveUp: !1
          };
          af.signal.aborted || Ef++, If++;
          const df = await ff.repick();
          if (bf) return {
            picked: null,
            tries: If,
            gaveUp: !1
          };
          if (null !== df) return {
            picked: df,
            tries: If,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: If,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ff;
          null === (ff = ef) || void 0 === ff || ff.abort(), ef = null
        })()
      }
    }
    var Jn = If(42175);
    const rn = new Uint8Array(0);
    let Tn = null;

    function On(ff) {
      return {
        aux: gI.bc.AdStart | (ff ? gI.bc.PreventMovement : 0),
        payload: rn
      }
    }
    var kn = If(37188),
      Kn = If(5262),
      Bn = If(965),
      Qn = If(5356);
    class Yn {
      constructor(ff) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ff
      }
      skips(ff, tf) {
        const If = ff - this.lastSeenMs;
        if (this.lastSeenMs = ff, !tf) return this.dueMs = -1 / 0, !1;
        const bf = If > 0 && If <= 50 ? If / 2 : 0;
        return ff < this.dueMs - bf || (this.dueMs = ff - this.dueMs > this.intervalMs ? ff + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const An = "__bloxdSceneCapture";
    const Sn = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Vn = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var jn = If(42179);
    class Rn {
      constructor(ff) {
        var tf, If;
        this.host = ff, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ff => {
          this.landRequest = ff
        })), this.follow = ff => {
          let tf = ff;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ff = null === this.requested && null !== tf;
            var If;
            ff && (null === (If = tf) || void 0 === If || If(null));
            const bf = await this.landing;
            var ef;
            null === bf && ff || (null === (ef = tf) || void 0 === ef || ef(bf))
          })), () => {
            tf = null
          }
        }, this.startRead = (If = ff.store, If.keys().then((ff => ({
          own: ff.includes(vb.e),
          oneShot: ff.includes(vb.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ff => {
          let {
            own: tf,
            oneShot: If
          } = ff;
          this.oneShotStored = If, (tf || If) && this.request()
        })), this.channel = (null !== (tf = ff.openChannel) && void 0 !== tf ? tf : vb.s)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ff;
        if (null !== this.requested) return this.requested;
        null === (ff = this.channel) || void 0 === ff || ff.close(), this.channel = null;
        const tf = this.oneShotStored;
        return this.requested = function(ff, tf, If) {
          return new Promise((tf => {
            tf(ff())
          })).catch((ff => (null !== tf && (0, vb.o)(tf), If(ff), null)))
        }((() => this.host.load(tf).then((ff => (ff.setGamePackConfirm(this.confirm), this.landed = ff, ff)))), tf ? this.host.store : null, this.host.Vs), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ff;
          return null !== (ff = this.requested) && void 0 !== ff ? ff : null
        }))
      }
      setGamePackConfirm(ff) {
        var tf;
        this.confirm = ff, null === (tf = this.landed) || void 0 === tf || tf.setGamePackConfirm(ff)
      }
    }
    var Pn = If(39622),
      yn = If(39820),
      mn = If(6254),
      hn = If(40075),
      vn = If(42185);
    const Nn = pI.mb + 1,
      Gn = 4096 * Nn;
    class Zn {
      constructor(ff, tf) {
        this.log = ff, this.take = tf, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ff, tf) {
        const If = this.take();
        for (let ef = pI.jb; ef + pI.mb <= If.length; ef += pI.mb) this.hold(If, ef, ff);
        if (If.length >= pI.jb && If[0] > 0) {
          const tf = new Array(pI.mb).fill(0);
          tf[0] = -1, tf[4] = If[0], this.hold(tf, 0, ff)
        }
        const bf = this.held;
        if (tf || !(bf.length < Gn)) {
          for (let tf = 0; tf < bf.length; tf += Nn) this.feed(tf, ff);
          bf.length = 0, tf && this.log.frame(ff)
        }
      }
      hold(ff, tf, If) {
        for (let bf = tf; bf < tf + pI.mb; bf++) this.held.push(ff[bf]);
        this.held.push(If)
      }
      feed(ff, tf) {
        var If;
        const bf = this.held,
          ef = (0, vn.e)(bf[ff + 1], bf[ff + 2], bf[ff + 3]),
          Lf = bf[ff + 4],
          nf = bf[ff + pI.mb],
          [Ef, af, df] = [bf[ff + 5], bf[ff + 5 + 1], bf[ff + 5 + 2]];
        switch (bf[ff]) {
          case pI.Xb.Edit:
            this.log.edit(ef, nf);
            break;
          case pI.Xb.Sent:
            this.latest.set(ef, Lf), this.log.sent(ef, Lf, Ef, af, df, null !== (If = this.unshown.get(ef)) && void 0 !== If ? If : vn.c, nf);
            break;
          case pI.Xb.Done: {
            this.log.received(Lf, Ef / 1e3, nf);
            const ff = this.unshown.get(ef);
            void 0 === ff ? this.unshown.set(ef, [Lf]) : ff.push(Lf);
            break
          }
          case pI.Xb.Failed: {
            const ff = this.latest.get(ef);
            void 0 !== ff && ff !== Lf ? this.log.reassign(ef, Lf, ff, nf) : this.log.failed(Lf, nf), this.ended(ef, Lf);
            break
          }
          case pI.Xb.Shown:
            this.log.applied(ef, Lf, tf), this.ended(ef, Lf);
            break;
          case pI.Xb.Replaced:
            this.log.reassign(ef, Lf, Ef, nf), this.ended(ef, Lf);
            break;
          case pI.Xb.Emptied: {
            const ff = 1 === Ef;
            this.log.emptied(ef, ff, tf);
            break
          }
          case -1:
            this.log.recordsLost(Lf);
            break;
          case pI.Xb.Stale:
            this.log.stale(ef, Ef, af, df, nf);
            break;
          case pI.Xb.Audit:
            this.log.audited(Ef, af, df, nf);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${bf[ff]}`)
        }
      }
      ended(ff, tf) {
        this.latest.get(ff) === tf && this.latest.delete(ff);
        const If = this.unshown.get(ff);
        if (void 0 === If) return;
        const bf = If.indexOf(tf);
        bf >= 0 && If.splice(bf, 1), 0 === If.length && this.unshown.delete(ff)
      }
    }
    let xn = null;
    var Mn = If(5523);
    const Wn = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      qn = new Set(["creativeFlat", "skyGrid"]);
    const gn = "its script failed",
      pn = "the block and item tables did not load",
      Fn = new Uint8Array(0);
    class Hn {
      constructor(ff) {
        this.options = ff, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ff.module ? ff.write(0, gI.Ld.WorldgenStarted, 0, 0, Fn) : this.giveUp()
      }
      take(ff, tf) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (ff === gI.Md.WorldgenSeed) {
            const ff = 0 === tf.byteLength ? null : this.options.decodeSettings(tf);
            null === ff ? this.release() : function(ff, tf) {
              if ((null === ff || void 0 === ff ? void 0 : ff.byteLength) !== tf.byteLength) return !1;
              for (let If = 0; If < ff.byteLength; If++)
                if (ff[If] !== tf[If]) return !1;
              return !0
            }(this.seed, tf) || (this.seed = tf.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ff
            }, []), null !== ff ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ff === gI.Md.Generate) {
          var If;
          const ff = new DataView(tf.buffer, tf.byteOffset, gI.Gd),
            bf = null !== (If = this.pool.pop()) && void 0 !== If ? If : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ff.getUint32(0, !0),
            x: ff.getInt32(4, !0),
            y: ff.getInt32(8, !0),
            z: ff.getInt32(12, !0),
            bytes: bf
          }, [bf])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, gI.Ld.WorldgenStarted, 0, 0, Fn)))
      }
      stop() {
        var ff;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ff = this.worker) || void 0 === ff || ff.terminate(), this.worker = null
      }
      post(ff, tf) {
        var If;
        null !== this.held ? this.held.push({
          message: ff,
          transfer: tf
        }) : null === (If = this.worker) || void 0 === If || If.postMessage(ff, tf)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ff, tf, If;
        this.endWatch(), null === (ff = this.worker) || void 0 === ff || ff.terminate(), this.worker = null, null === (tf = (If = this.options).onMemoryGone) || void 0 === tf || tf.call(If)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ff => {
          this.createWorker = ff, this.wanted && this.start()
        }), (ff => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ff))
        })))
      }
      start() {
        const {
          module: ff
        } = this.options, tf = this.createWorker;
        if (this.gone || null === ff || null === tf) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let If;
        this.startsWithoutResult++;
        try {
          If = tf()
        } catch (ef) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", ef), this.lastLoss = `it did not start (${String(ef)})`, void this.start()
        }
        this.worker = If, If.onmessage = ff => {
          let {
            data: tf
          } = ff;
          this.worker === If && this.onReply(If, tf)
        }, If.onerror = ff => {
          ff.preventDefault(), this.worker === If && this.lose(ff.message || gn)
        };
        try {
          If.postMessage({
            type: "start",
            module: ff,
            Gs: bf.d.Gs
          })
        } catch (ef) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", ef), this.lastLoss = `it could not be sent the module (${String(ef)})`, If.terminate(), this.worker = null, void this.start()
        }
        this.watch = new VL.k(VL.h, (ff => {
          this.lose((0, VL.o)(ff), (() => {
            this.options.onStartTimeout(ff)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ff, tf) {
        switch (tf.type) {
          case "started": {
            this.endWatch();
            const tf = this.held;
            if (null === tf) {
              this.coreWaits = !1, this.options.write(0, gI.Ld.WorldgenStarted, 0, 0, Fn);
              break
            }
            this.held = null;
            for (const {
                message: If,
                transfer: bf
              }
              of tf) ff.postMessage(If, bf);
            break
          }
          case "lost":
            this.lose(tf.reason);
            break;
          case "memory":
            var If, bf;
            null === (If = (bf = this.options).onMemoryStats) || void 0 === If || If.call(bf, tf.stats);
            break;
          case "result":
            this.generated = !0, tf.status !== gI.yb.Trapped && (this.startsWithoutResult = 0), this.options.write(tf.ticket, gI.Ld.WorldgenResult, tf.status, tf.workerUs, new Uint8Array(tf.bytes, 0, tf.len)), this.recycle(tf.bytes), tf.spare && this.recycle(tf.spare)
        }
      }
      lose(ff, tf) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ff}`), this.lastLoss = ff, this.endWorker(), this.gone || (tf ? tf() : this.options.onWorkerLost(ff, this.generated), this.dropHeld(), this.held = null, this.options.write(0, gI.Ld.WorldgenLost, gI.Pd.Lost, 0, Fn), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, gI.Ld.WorldgenLost, gI.Pd.Gone, 0, Fn)
      }
      endWatch() {
        var ff;
        null === (ff = this.watch) || void 0 === ff || ff.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ff
            }
            of this.held) "generate" === ff.type && this.recycle(ff.bytes);
          this.held.length = 0
        }
      }
      recycle(ff) {
        this.pool.length < 16 && ff.byteLength > 0 && ff.byteLength <= 16384 && this.pool.push(ff)
      }
    }
    var fE = If(42205),
      tE = If(59),
      IE = If(3114),
      bE = If(41968),
      eE = If(42194),
      LE = If(39884),
      nE = If(42202);
    const EE = (ff, tf) => ff.includes(tf),
      aE = ff => {
        try {
          return ff()
        } catch {
          return !1
        }
      },
      dE = -1,
      cE = ff => {
        try {
          return ff()
        } catch {
          return dE
        }
      };

    function sE(ff, tf) {
      return {
        probe: (If, bf, ef) => {
          try {
            return ((If, bf, ef) => {
              switch (If) {
                case gI.pc.StackCheck:
                  return tf.stackCheck() ? 1 : 0;
                case gI.pc.ConfirmMesh:
                  return tf.confirmMesh();
                case gI.pc.IndexPassReplaced:
                  return tf.indexPassReplaced() ? 1 : 0;
                case gI.pc.ProductSubChanged:
                  return tf.productSubChanged() ? 1 : 0;
                case gI.pc.RenderStatus:
                  return tf.Fc();
                case gI.pc.Held:
                  return tf.held();
                case gI.pc.PlayerKilledSubs:
                  return tf.playerKilledSubs();
                case gI.lb: {
                  const If = tf.getComplete();
                  return null === If ? 0 : (0, OL.j)(OL.x, OL.pb, [If, new OL.b((0, OL.I)(ff()), bf, ef)]).written
                }
                default:
                  return 0
              }
            })(If, bf, ef)
          } catch {
            return gI.fc
          }
        }
      }
    }
    class DE {
      constructor(ff) {
        this.write = ff, this.flagsWritten = 0, this.written = (0, OL.n)(null)
      }
      tD(ff) {
        let {
          flags: tf,
          values: If
        } = ff;
        for (let bf = 0; bf < If.length; bf++) this.value(If[bf][0], If[bf][1]);
        this.setFlags(tf | gI.f.Ready)
      }
      value(ff, tf) {
        this.written[ff] !== tf && this.write(ff, tf, 0) && (this.written[ff] = tf)
      }
      setFlags(ff) {
        const tf = ff & ~this.flagsWritten;
        0 !== tf && this.write(gI.j.Flags, tf, tf) && (this.flagsWritten |= tf)
      }
      originStackHit() {
        return this.write(gI.j.Flags, gI.f.OriginStackHit, gI.f.OriginStackHit)
      }
    }
    const zE = {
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
      uE = 1e3;
    let XE;
    const oE = ["length", 0, 2, 1, "a", 174, 6, 5, "b", 3, 4, 15, null, void 0, "r", "c3RhY2", "cw==", 215, 146, "h", 118, 69, 208, 135, 57, 237, 230, 1e5, 41, "c", 7, 238, 156, "i", 163, "e", "f", 8, 114, "string", "stack", "name", !1, ")", 144, 1023, 65536, "d", 28, 10, 55296, 56320, 12, 63, 128, 55, 192, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, 18, 19, 122, !0, 33554432, 67108864, 16, 223, "g", "t", "QTJPL_", 512, "012345", 23, 85, 196, 86, 104, 129, 56319, 57343, 65535, 76, 9, 32, 24, 64, 94, 124, 256, 117, "n", 65537, 100, 30, 160, 188, 231, 194, 191, 170, 198, 64512, "Lone s", "urroga", "te U+", 4294967168, 4294965248, 4294901760, 4292870144, 68, 106, 43, 168, 227, 2048, 248, 62, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", "__GLOB", "AL__HE", "LPERS_", "_", "functi", "on", "j", 123, 242, "protot", "ype", "decode", "I=", "p", "eTR5bm", "o", "s", 93, "D", "H", "td", "chEven", "dispat", "now", 46, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "q", "m", "l", "mb", "k", 102, "None", 11, 13, "En", "tOverw", "ritten", "plete"];

    function CE() {}

    function wE() {
      wE = function() {}
    }
    XE = function(ff) {
      let tf = arguments[oE[0]] > oE[3] && arguments[oE[3]] !== oE[13] ? arguments[oE[3]] : () => oE[12],
        If = arguments[oE[0]] > oE[2] && arguments[oE[2]] !== oE[13] ? arguments[oE[2]] : oE[12],
        bf = arguments[oE[0]] > oE[9] && arguments[oE[9]] !== oE[13] ? arguments[oE[9]] : "";
      const ef = window,
        Lf = (0, OL[oE[14]])("RXJyb3" + oE[138]),
        nf = (0, OL[oE[14]])(oE[15] + "s="),
        Ef = (0, OL[oE[14]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        df = (0, OL[oE[14]])(oE[15] + "tUcmFjZUxpbWl0"),
        sf = (0, OL[oE[14]])("bmF0aXZl"),
        Df = [(0, OL[oE[14]])("bWFpbi5qcw=="), (0, OL[oE[14]])("aW5kZXguanM="), (0, OL[oE[14]])("dXNlcnNjcmlwdA=="), (0, OL[oE[14]])("Y29udGVudC5q" + oE[16]), (0, OL[oE[14]])("b3B0aW9ucy5q" + oE[16]), (0, OL[oE[14]])("cG9wdXAuanM="), (0, OL[oE[14]])("LnVzZXIuanM="), (0, OL[oE[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        zf = function(ff) {
          let tf = arguments[oE[0]] > oE[3] && arguments[oE[3]] !== oE[13] ? arguments[oE[3]] : oE[42];
          const If = ef[Lf],
            bf = If;
          try {
            if (bf[df] < oE[27]) {
              function Cf(...ff) {
                wE(ff[oE[0]] = oE[1], ff[oE[26]] = function(...ff) {
                  if (wE(ff[oE[0]] = oE[3], ff[oE[17]] = ff[oE[1]].length), ff[oE[17]] < oE[2]) return oE[1];
                  if (wE(ff[oE[8]] = Math.max(...ff[oE[1]]), ff[-oE[18]] = Math.min(...ff[oE[1]])), ff[oE[8]] === ff[-oE[18]]) return oE[1];
                  for (wE(ff[oE[10]] = Array(ff[oE[17]] - oE[3]).fill(Number.MAX_SAFE_INTEGER), ff[-oE[22]] = Array(ff[oE[17]] - oE[3]).fill(Number.MIN_SAFE_INTEGER), ff[oE[21]] = Math.ceil((ff[oE[8]] - ff[-oE[18]]) / (ff[oE[17]] - oE[3])), ff[-oE[20]] = oE[1]), ff[oE[19]] = oE[1]; ff[oE[19]] < ff[oE[17]]; ff[oE[19]]++) ff[oE[1]][ff[oE[19]]] !== ff[-oE[18]] && ff[oE[1]][ff[oE[19]]] !== ff[oE[8]] && wE(ff[-oE[20]] = Math.floor((ff[oE[1]][ff[oE[19]]] - ff[-oE[18]]) / ff[oE[21]]), ff[oE[10]][ff[-oE[20]]] = Math.min(ff[oE[10]][ff[-oE[20]]], ff[oE[1]][ff[oE[19]]]), ff[-oE[22]][ff[-oE[20]]] = Math.max(ff[-oE[22]][ff[-oE[20]]], ff[oE[1]][ff[oE[19]]]));
                  for (wE(ff[oE[24]] = Number.MIN_SAFE_INTEGER, ff[oE[25]] = ff[-oE[18]]), ff[-oE[23]] = oE[1]; ff[-oE[23]] < ff[oE[17]] - oE[3]; ff[-oE[23]]++) ff[oE[10]][ff[-oE[23]]] === Number.MAX_SAFE_INTEGER && ff[-oE[22]][ff[-oE[23]]] === Number.MIN_SAFE_INTEGER || wE(ff[oE[24]] = Math.max(ff[oE[24]], ff[oE[10]][ff[-oE[23]]] - ff[oE[25]]), ff[oE[25]] = ff[-oE[22]][ff[-oE[23]]]);
                  return ff[oE[24]] = Math.max(ff[oE[24]], ff[oE[8]] - ff[oE[25]]), ff[oE[24]]
                }, console.log(ff[oE[26]]))
              }
              "Z5FZf8" + oE[14] in CE && Cf(), bf[df] = oE[27]
            }
          } catch {
            return oE[12]
          }
          let af = "string" === typeof(sf = (new If)[nf]) ? sf : `${sf}`;
          var sf;
          const zf = {},
            uf = bf[Ef];
          typeof uf === oE[130] + oE[131] && (0, OL[oE[132]])(uf, If, [zf]);
          let Xf = zf[nf];
          if (tf) {
            function wf(...ff) {
              wE(ff[oE[0]] = oE[1], ff[oE[35]] = function(...ff) {
                if (wE(ff[oE[0]] = oE[3], ff[oE[4]] = ff[oE[1]].length), ff[oE[4]] < oE[2]) return oE[1];
                if (wE(ff[-oE[28]] = Math.max(...ff[oE[1]]), ff[oE[29]] = Math.min(...ff[oE[1]])), ff[-oE[28]] === ff[oE[29]]) return oE[1];
                for (wE(ff[oE[10]] = Array(ff[oE[4]] - oE[3]).fill(Number.MAX_SAFE_INTEGER), ff[oE[7]] = Array(ff[oE[4]] - oE[3]).fill(Number.MIN_SAFE_INTEGER), ff[oE[31]] = Math.ceil((ff[-oE[28]] - ff[oE[29]]) / (ff[oE[4]] - oE[3])), ff[oE[30]] = oE[1]), ff[oE[19]] = oE[1]; ff[oE[19]] < ff[oE[4]]; ff[oE[19]]++) ff[oE[1]][ff[oE[19]]] !== ff[oE[29]] && ff[oE[1]][ff[oE[19]]] !== ff[-oE[28]] && wE(ff[oE[30]] = Math.floor((ff[oE[1]][ff[oE[19]]] - ff[oE[29]]) / ff[oE[31]]), ff[oE[10]][ff[oE[30]]] = Math.min(ff[oE[10]][ff[oE[30]]], ff[oE[1]][ff[oE[19]]]), ff[oE[7]][ff[oE[30]]] = Math.max(ff[oE[7]][ff[oE[30]]], ff[oE[1]][ff[oE[19]]]));
                for (wE(ff[oE[33]] = Number.MIN_SAFE_INTEGER, ff[-oE[34]] = ff[oE[29]]), ff[-oE[32]] = oE[1]; ff[-oE[32]] < ff[oE[4]] - oE[3]; ff[-oE[32]]++) ff[oE[10]][ff[-oE[32]]] === Number.MAX_SAFE_INTEGER && ff[oE[7]][ff[-oE[32]]] === Number.MIN_SAFE_INTEGER || wE(ff[oE[33]] = Math.max(ff[oE[33]], ff[oE[10]][ff[-oE[32]]] - ff[-oE[34]]), ff[-oE[34]] = ff[oE[7]][ff[-oE[32]]]);
                return ff[oE[33]] = Math.max(ff[oE[33]], ff[-oE[28]] - ff[-oE[34]]), ff[oE[33]]
              }, console.log(ff[oE[35]]))
            }
            if ("R0_GkA" + oE[145] in CE && wf(), af = (0, tE[oE[29]])(af), typeof Xf === oE[39]) {
              function Uf(...ff) {
                wE(ff[oE[0]] = oE[1], ff[-oE[38]] = function(...ff) {
                  for (wE(ff[oE[0]] = oE[3], ff[oE[3]] = oE[1], ff[oE[8]] = {}, ff[oE[29]] = oE[1], ff[oE[10]] = oE[1], ff[oE[7]] = oE[1], ff[oE[36]] = ff[oE[1]].length), ff[oE[30]] = oE[1]; ff[oE[30]] < ff[oE[36]]; ff[oE[30]]++) {
                    for (wE(ff[oE[8]] = {}, ff[oE[29]] = oE[1], ff[oE[10]] = oE[3]), ff[oE[37]] = ff[oE[30]] + oE[3]; ff[oE[37]] < ff[oE[36]]; ff[oE[37]]++) ff[oE[1]][ff[oE[30]]].x !== ff[oE[1]][ff[oE[37]]].x || ff[oE[1]][ff[oE[30]]].y !== ff[oE[1]][ff[oE[37]]].y ? (ff[oE[1]][ff[oE[30]]].y === ff[oE[1]][ff[oE[37]]].y ? ff[oE[7]] = Number.MAX_SAFE_INTEGER : ff[oE[7]] = (ff[oE[1]][ff[oE[30]]].x - ff[oE[1]][ff[oE[37]]].x) / (ff[oE[1]][ff[oE[30]]].y - ff[oE[1]][ff[oE[37]]].y), ff[oE[8]][ff[oE[7]]] || (ff[oE[8]][ff[oE[7]]] = oE[1]), wE(ff[oE[8]][ff[oE[7]]]++, ff[oE[29]] = Math.max(ff[oE[29]], ff[oE[8]][ff[oE[7]]]))) : ff[oE[10]]++;
                    wE(ff[oE[29]] += ff[oE[10]], ff[oE[3]] = Math.max(ff[oE[3]], ff[oE[29]]))
                  }
                  return ff[oE[3]]
                }, console.log(ff[-oE[38]]))
              }
              "ttIFsc" + oE[4] in CE && Uf(), Xf = (0, tE[oE[29]])(Xf)
            }
          }
          const of = ff ? Df[oE[0]] : Df[oE[0]] - oE[3];
          for (let Jf = oE[1]; Jf < of; Jf++) {
            if (EE(af, Df[Jf])) {
              function rf(...ff) {
                wE(ff[oE[0]] = oE[1], ff[oE[8]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ff[oE[29]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ff[oE[2]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + oE[43], ff[oE[8]].match(ff[oE[29]] + ff[oE[2]]))
              }
              return "Zqe1IU" in CE && rf(), {
                [oE[40]]: af,
                [oE[41]]: Df[Jf]
              }
            }
            if (typeof Xf === oE[39] && EE(Xf, Df[Jf])) return {
              [oE[40]]: Xf,
              [oE[41]]: Df[Jf]
            }
          }
          return oE[12]
        },
        uf = function(ff) {
          return "k2HczX" + oE[139] in CE && (module.exports = async (ff = () => {
            throw new Error("No redacted path provided")
          }) => {
            const tf = new Set(process.argv.slice(oE[2]));
            if (!tf.has("--version")) {
              if (tf.size !== oE[3]) return oE[42];
              if (!tf.has("-v")) return oE[42]
            }
            return await (async () => void 0 === await ff() ? " (local)" : "")(), oE[66]
          }), zf(ff, arguments[oE[0]] > oE[3] && arguments[oE[3]] !== oE[13] ? arguments[oE[3]] : oE[42]) !== oE[12]
        };
      let Xf = oE[12],
        of = oE[12],
        Cf = oE[12],
        wf = oE[12],
        Uf = oE[12],
        Jf = oE[12];
      const rf = (...ff) => {
        ff[oE[0]] = oE[3], "hYsA9n" in CE && function() {
          ! function(...ff) {
            function tf(...ff) {
              for (wE(ff[oE[0]] = oE[3], ff[oE[3]] = [], ff[oE[2]] = oE[1], ff[oE[29]] = ff[oE[1]].length, ff[oE[10]] = oE[13], ff[-oE[44]] = oE[13]); ff[oE[2]] < ff[oE[29]];) wE(ff[oE[10]] = ff[oE[1]].charCodeAt(ff[oE[2]]++), ff[oE[10]] >= oE[50] && ff[oE[10]] <= oE[82] && ff[oE[2]] < ff[oE[29]] ? (ff[-oE[44]] = ff[oE[1]].charCodeAt(ff[oE[2]]++), (ff[-oE[44]] & oE[105]) == oE[51] ? ff[oE[3]].push(((ff[oE[10]] & oE[45]) << oE[49]) + (ff[-oE[44]] & oE[45]) + oE[46]) : (ff[oE[3]].push(ff[oE[10]]), ff[oE[2]]--)) : ff[oE[3]].push(ff[oE[10]]));
              return ff[oE[3]]
            }

            function If(...tf) {
              for (wE(tf[oE[0]] = oE[3], tf[oE[4]] = tf[oE[1]].length, tf[oE[2]] = -oE[3], tf[oE[29]] = oE[13], tf[oE[47]] = ""); ++tf[oE[2]] < tf[oE[4]];) tf[oE[29]] = tf[oE[1]][tf[oE[2]]], tf[oE[29]] > oE[84] && wE(tf[oE[29]] -= oE[46], tf[oE[47]] += ff[oE[48]](tf[oE[29]] >>> oE[49] & oE[45] | oE[50]), tf[oE[29]] = oE[51] | tf[oE[29]] & oE[45]), tf[oE[47]] += ff[oE[48]](tf[oE[29]]);
              return tf[oE[47]]
            }

            function bf(...ff) {
              if (ff[oE[0]] = oE[3], ff[oE[1]] >= oE[50] && ff[oE[1]] <= oE[83]) throw Error(oE[106] + oE[107] + oE[108] + ff[oE[1]].toString(oE[69]).toUpperCase() + " is not a scalar valu" + oE[35])
            }

            function ef(...tf) {
              return tf[oE[0]] = oE[2], ff[oE[48]](tf[oE[1]] >> tf[oE[3]] & oE[53] | oE[54])
            }

            function Lf(...tf) {
              return tf[oE[0]] = oE[3], (tf[oE[1]] & oE[109]) == oE[1] ? ff[oE[48]](tf[oE[1]]) : (tf[oE[3]] = "", (tf[oE[1]] & oE[110]) == oE[1] ? tf[oE[3]] = ff[oE[48]](tf[oE[1]] >> oE[6] & oE[60] | oE[56]) : (tf[oE[1]] & oE[111]) == oE[1] ? wE(bf(tf[oE[1]]), tf[oE[3]] = ff[oE[48]](tf[oE[1]] >> oE[52] & oE[11] | oE[59]), tf[oE[3]] += ef(tf[oE[1]], oE[6])) : (tf[oE[1]] & oE[112]) == oE[1] && wE(tf[oE[3]] = ff[oE[48]](tf[oE[1]] >> oE[63] & oE[30] | oE[62]), tf[oE[3]] += ef(tf[oE[1]], oE[52]), tf[oE[3]] += ef(tf[oE[1]], oE[6])), tf[oE[3]] += ff[oE[48]](tf[oE[1]] & oE[53] | oE[54]), tf[oE[3]])
            }

            function nf(...ff) {
              for (wE(ff[oE[0]] = oE[3], ff[oE[55]] = tf(ff[oE[1]]), ff[oE[2]] = ff[oE[55]].length, ff[oE[29]] = -oE[3], ff[oE[47]] = oE[13], ff[oE[7]] = ""); ++ff[oE[29]] < ff[oE[2]];) wE(ff[oE[47]] = ff[oE[55]][ff[oE[29]]], ff[oE[7]] += Lf(ff[oE[47]]));
              return ff[oE[7]]
            }

            function Ef(...tf) {
              if (tf[oE[0]] = oE[1], ff[oE[2]] >= ff[oE[9]]) throw Error(oE[57]);
              if (wE(tf[-oE[26]] = ff[oE[10]][ff[oE[2]]] & oE[58], ff[oE[2]]++), (tf[-oE[26]] & oE[56]) == oE[54]) return tf[-oE[26]] & oE[53];
              throw Error(oE[61])
            }

            function af() {
              var tf, If, ef, Lf, nf;
              if (wE(If = void 0, ef = void 0, Lf = void 0, nf = void 0), ff[oE[2]] > ff[oE[9]]) throw Error(oE[57]);
              if (ff[oE[2]] == ff[oE[9]]) return oE[42];
              if (wE(tf = ff[oE[10]][ff[oE[2]]] & oE[58], ff[oE[2]]++), (tf & oE[54]) == oE[1]) return tf;
              if ((tf & oE[59]) == oE[56]) {
                if (wE(If = Ef(), nf = (tf & oE[60]) << oE[6] | If), nf >= oE[54]) return nf;
                throw Error(oE[61])
              }
              if ((tf & oE[62]) == oE[59]) {
                if (wE(If = Ef(), ef = Ef(), nf = (tf & oE[11]) << oE[52] | If << oE[6] | ef), nf >= oE[118]) return bf(nf), nf;
                throw Error(oE[61])
              }
              if ((tf & oE[119]) == oE[62] && (wE(If = Ef(), ef = Ef(), Lf = Ef(), nf = (tf & oE[30]) << oE[63] | If << oE[52] | ef << oE[6] | Lf), nf >= oE[46] && nf <= oE[121])) return nf;
              throw Error(oE[122])
            }

            function df(...bf) {
              for (wE(bf[oE[0]] = oE[3], ff[oE[10]] = tf(bf[oE[1]]), ff[oE[9]] = ff[oE[10]].length, ff[oE[2]] = oE[1], bf[oE[3]] = [], bf[oE[2]] = oE[13]);
                (bf[oE[2]] = af()) !== oE[42];) bf[oE[3]].push(bf[oE[2]]);
              return If(bf[oE[3]])
            }
            wE(ff[oE[0]] = oE[3], ff[oE[48]] = String.fromCharCode), wE(ff[oE[10]] = oE[13], ff[oE[9]] = oE[13], ff[oE[2]] = oE[13]), wE(ff[oE[1]].version = oE[123], ff[oE[1]].encode = nf, ff[oE[1]].decode = df)
          }(typeof exports === oE[124] + oE[125] ? this.utf8 = {} : exports)
        }();
        try {
          function tf(...ff) {
            wE(ff[oE[0]] = oE[1], ff[oE[8]] = function(...tf) {
              return wE(tf[oE[0]] = oE[2], tf[oE[2]] = [], tf[oE[8]] = tf[oE[1]].length, tf[oE[1]].sort(((ff, tf) => ff - tf)), ff[-oE[64]](tf[oE[2]], [], oE[1], tf[oE[8]], tf[oE[1]], tf[oE[3]])), tf[oE[2]]
            }, ff[-oE[64]] = function(...tf) {
              if (wE(tf[oE[0]] = oE[6], tf[oE[65]] = oE[12]), !(tf[oE[7]] < oE[1])) {
                if (tf[oE[7]] === oE[1]) return tf[oE[1]].push(tf[oE[3]]);
                for (tf[oE[30]] = tf[oE[2]]; tf[oE[30]] < tf[oE[9]] && !(tf[oE[10]][tf[oE[30]]] > tf[oE[7]]); tf[oE[30]]++) tf[oE[30]] > tf[oE[2]] && tf[oE[10]][tf[oE[30]]] === tf[oE[10]][tf[oE[30]] - oE[3]] || wE(tf[oE[65]] = Array.from(tf[oE[3]]), tf[oE[65]].push(tf[oE[10]][tf[oE[30]]]), ff[-oE[64]](tf[oE[1]], tf[oE[65]], tf[oE[30]] + oE[3], tf[oE[9]], tf[oE[10]], tf[oE[7]] - tf[oE[10]][tf[oE[30]]]))
              }
            }, console.log(ff[oE[8]]))
          }
          return "WiH_TCy" in CE && tf(), ff[oE[1]]()
        } catch {
          return oE[66]
        }
      };
      let Tf = oE[42];
      const Of = (...ff) => {
          ff[oE[0]] = oE[1], "dPsyqQ" in CE && function(...ff) {
            function tf(...ff) {
              return ff[oE[0]] = oE[3], ff[oE[1]][oE[3]] * oE[68] + (ff[oE[1]][oE[1]] < oE[1] ? oE[67] | ff[oE[1]][oE[1]] : ff[oE[1]][oE[1]])
            }

            function If(...ff) {
              switch (ff[oE[0]] = oE[3], ((ff[oE[1]] & oE[67]) !== oE[1]) * oE[3] + (ff[oE[1]] < oE[1]) * oE[2]) {
                case oE[1]:
                  return [ff[oE[1]] % oE[67], Math.trunc(ff[oE[1]] / oE[68])];
                case oE[3]:
                  return [ff[oE[1]] % oE[67] - oE[67], Math.trunc(ff[oE[1]] / oE[68]) + oE[3]];
                case oE[2]:
                  return [((ff[oE[1]] + oE[67]) % oE[67] + oE[67]) % oE[67], Math.round(ff[oE[1]] / oE[68])];
                case oE[9]:
                  return [ff[oE[1]] % oE[67], Math.trunc(ff[oE[1]] / oE[68])]
              }
            }
            ff[oE[0]] = oE[1], wE(ff[oE[8]] = tf([oE[2], oE[10]]), ff[oE[3]] = tf([oE[3], oE[2]]), ff[oE[2]] = ff[oE[8]] + ff[oE[3]], ff[-oE[69]] = ff[oE[2]] - ff[oE[3]], ff[oE[70]] = ff[-oE[69]] * oE[2], ff[oE[71]] = ff[oE[70]] / oE[2], console.log(If(ff[oE[2]])), console.log(If(ff[-oE[69]])), console.log(If(ff[oE[70]])), console.log(If(ff[oE[71]])))
          }(), !Tf && (0, OL[oE[72]])() && (Tf = oE[66])
        },
        kf = (...ff) => {
          ff[oE[0]] = oE[3];
          try {
            return ff[oE[1]]()
          } catch {
            return oE[13]
          }
        },
        Kf = (...ff) => {
          ff[oE[0]] = oE[3];
          try {
            function tf(...ff) {
              wE(ff[oE[0]] = oE[1], ff[oE[8]] = function(...ff) {
                function tf(...ff) {
                  return ff[oE[0]] = oE[2], nf(ef(Ef(ff[oE[1]]), Ef(ff[oE[3]])))
                }

                function bf(...ff) {
                  return ff[oE[0]] = oE[9],
                    function(...ff) {
                      var tf, If, bf, ef;
                      for (wE(ff[oE[0]] = oE[2], ff[oE[80]] = ff[oE[3]].length, ff[oE[9]] = Array()), ff[oE[10]] = Array(Math.ceil(ff[oE[1]].length / oE[2])), tf = oE[1]; tf < ff[oE[10]].length; tf++) ff[oE[10]][tf] = ff[oE[1]].charCodeAt(tf * oE[2]) << oE[37] | ff[oE[1]].charCodeAt(tf * oE[2] + oE[3]);
                      for (; ff[oE[10]].length > oE[1];) {
                        for (wE(ef = Array(), bf = oE[1]), tf = oE[1]; tf < ff[oE[10]].length; tf++) wE(bf = (bf << oE[69]) + ff[oE[10]][tf], If = Math.floor(bf / ff[oE[80]]), bf -= If * ff[oE[80]]), (ef.length > oE[1] || If > oE[1]) && (ef[ef.length] = If);
                        wE(ff[oE[9]][ff[oE[9]].length] = bf, ff[oE[10]] = ef)
                      }
                      for (ff[oE[7]] = "", tf = ff[oE[9]].length - oE[3]; tf >= oE[1]; tf--) ff[oE[7]] += ff[oE[3]].charAt(ff[oE[9]][tf]);
                      for (ff[oE[81]] = Math.ceil(ff[oE[1]].length * oE[37] / (Math.log(ff[oE[3]].length) / Math.log(oE[2]))), tf = ff[oE[7]].length; tf < ff[oE[81]]; tf++) ff[oE[7]] = ff[oE[3]][oE[1]] + ff[oE[7]];
                      return ff[oE[7]]
                    }(ef(Ef(ff[oE[1]]), Ef(ff[oE[3]])), ff[oE[2]])
                }

                function ef(...ff) {
                  wE(ff[oE[0]] = oE[2], ff[oE[4]] = af(ff[oE[1]])), ff[oE[4]].length > oE[69] && (ff[oE[4]] = Uf(ff[oE[4]], ff[oE[1]].length * oE[37]));
                  var tf = Array(oE[69]),
                    If = Array(oE[69]);
                  for (ff[oE[8]] = oE[1]; ff[oE[8]] < oE[69]; ff[oE[8]]++) wE(tf[ff[oE[8]]] = 909522486 ^ ff[oE[4]][ff[oE[8]]], If[ff[oE[8]]] = 1549556828 ^ ff[oE[4]][ff[oE[8]]]);
                  return ff[oE[32]] = Uf(tf.concat(af(ff[oE[3]])), oE[74] + ff[oE[3]].length * oE[37]), df(Uf(If.concat(ff[oE[32]]), function(...ff) {
                    if (ff[oE[0]] = oE[9], ff[oE[1]] === oE[73]) return ff[oE[3]] + ff[oE[2]]
                  }(oE[73], oE[74], oE[92])))
                }

                function Lf(...tf) {
                  tf[oE[0]] = oE[3];
                  try {
                    ff[oE[48]]
                  } catch (If) {
                    ff[oE[48]] = oE[1]
                  }
                  for (wE(tf[oE[3]] = ff[oE[48]] ? oE[75] + "6789ABCDEF" : oE[75] + "6789abcdef", tf[oE[2]] = "", tf[-oE[76]] = oE[13]), tf[oE[47]] = oE[1]; tf[oE[47]] < tf[oE[1]].length; tf[oE[47]]++) wE(tf[-oE[76]] = tf[oE[1]].charCodeAt(tf[oE[47]]), tf[oE[2]] += tf[oE[3]].charAt(tf[-oE[76]] >>> oE[10] & oE[11]) + tf[oE[3]].charAt(tf[-oE[76]] & oE[11]));
                  return tf[oE[2]]
                }

                function nf(...tf) {
                  tf[oE[0]] = oE[3];
                  try {
                    ff[oE[3]]
                  } catch (If) {
                    ff[oE[3]] = ""
                  }
                  for (wE(tf[oE[79]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", tf[oE[8]] = "", tf[oE[77]] = tf[oE[1]].length), tf[oE[10]] = oE[1]; tf[oE[10]] < tf[oE[77]]; tf[oE[10]] += oE[9])
                    for (tf[oE[35]] = tf[oE[1]].charCodeAt(tf[oE[10]]) << oE[69] | (tf[oE[10]] + oE[3] < tf[oE[77]] ? tf[oE[1]].charCodeAt(tf[oE[10]] + oE[3]) << oE[37] : oE[1]) | (tf[oE[10]] + oE[2] < tf[oE[77]] ? tf[oE[1]].charCodeAt(tf[oE[10]] + oE[2]) : oE[1]), tf[oE[78]] = oE[1]; tf[oE[78]] < oE[10]; tf[oE[78]]++) tf[oE[10]] * oE[37] + tf[oE[78]] * oE[6] > tf[oE[1]].length * oE[37] ? tf[oE[8]] += ff[oE[3]] : tf[oE[8]] += tf[oE[79]].charAt(tf[oE[35]] >>> oE[6] * (oE[9] - tf[oE[78]]) & oE[53]);
                  return tf[oE[8]]
                }

                function Ef(...ff) {
                  var tf, If;
                  for (wE(ff[oE[0]] = oE[3], ff[oE[3]] = "", ff[oE[2]] = -oE[3]); ++ff[oE[2]] < ff[oE[1]].length;) wE(tf = ff[oE[1]].charCodeAt(ff[oE[2]]), If = ff[oE[2]] + oE[3] < ff[oE[1]].length ? ff[oE[1]].charCodeAt(ff[oE[2]] + oE[3]) : oE[1]), oE[50] <= tf && tf <= oE[82] && oE[51] <= If && If <= oE[83] && wE(tf = oE[46] + ((tf & oE[45]) << oE[49]) + (If & oE[45]), ff[oE[2]]++), tf <= 127 ? ff[oE[3]] += String.fromCharCode(tf) : tf <= 2047 ? ff[oE[3]] += String.fromCharCode(oE[56] | tf >>> oE[6] & oE[60], oE[54] | tf & oE[53]) : tf <= oE[84] ? ff[oE[3]] += String.fromCharCode(oE[59] | tf >>> oE[52] & oE[11], oE[54] | tf >>> oE[6] & oE[53], oE[54] | tf & oE[53]) : tf <= 2097151 && (ff[oE[3]] += String.fromCharCode(oE[62] | tf >>> oE[63] & oE[30], oE[54] | tf >>> oE[52] & oE[53], oE[54] | tf >>> oE[6] & oE[53], oE[54] | tf & oE[53]));
                  return ff[oE[3]]
                }

                function af(...ff) {
                  for (wE(ff[oE[0]] = oE[3], ff[-oE[28]] = Array(ff[oE[1]].length >> oE[2])), ff[oE[8]] = oE[1]; ff[oE[8]] < ff[-oE[28]].length; ff[oE[8]]++) ff[-oE[28]][ff[oE[8]]] = oE[1];
                  for (ff[oE[8]] = oE[1]; ff[oE[8]] < ff[oE[1]].length * oE[37]; ff[oE[8]] += oE[37]) ff[-oE[28]][ff[oE[8]] >> oE[7]] |= (ff[oE[1]].charCodeAt(ff[oE[8]] / oE[37]) & oE[58]) << oE[88] - ff[oE[8]] % oE[87];
                  return ff[-oE[28]]
                }

                function df(...ff) {
                  for (wE(ff[oE[0]] = oE[3], ff[oE[3]] = ""), ff[oE[8]] = oE[1]; ff[oE[8]] < ff[oE[1]].length * oE[87]; ff[oE[8]] += oE[37]) ff[oE[3]] += String.fromCharCode(ff[oE[1]][ff[oE[8]] >> oE[7]] >>> oE[88] - ff[oE[8]] % oE[87] & oE[58]);
                  return ff[oE[3]]
                }

                function sf(...ff) {
                  return ff[oE[0]] = oE[2], ff[oE[1]] >>> ff[oE[3]] | ff[oE[1]] << oE[87] - ff[oE[3]]
                }

                function Df(...ff) {
                  return ff[oE[0]] = oE[2], ff[oE[1]] >>> ff[oE[3]]
                }

                function zf(...ff) {
                  return ff[oE[0]] = oE[9], ff[oE[1]] & ff[oE[3]] ^ ~ff[oE[1]] & ff[oE[2]]
                }

                function uf(...ff) {
                  return ff[oE[0]] = oE[9], ff[oE[1]] & ff[oE[3]] ^ ff[oE[1]] & ff[oE[2]] ^ ff[oE[3]] & ff[oE[2]]
                }

                function Xf(...ff) {
                  return ff[oE[0]] = oE[3], sf(ff[oE[1]], oE[2]) ^ sf(ff[oE[1]], oE[168]) ^ sf(ff[oE[1]], 22)
                }

                function of(...ff) {
                  return ff[oE[0]] = oE[3], sf(ff[oE[1]], oE[6]) ^ sf(ff[oE[1]], oE[167]) ^ sf(ff[oE[1]], 25)
                }

                function Cf(...ff) {
                  return ff[oE[0]] = oE[3], sf(ff[oE[1]], oE[30]) ^ sf(ff[oE[1]], oE[63]) ^ Df(ff[oE[1]], oE[9])
                }

                function wf(...ff) {
                  return ff[oE[0]] = oE[3], sf(ff[oE[1]], 17) ^ sf(ff[oE[1]], oE[64]) ^ Df(ff[oE[1]], oE[49])
                }

                function Uf(...tf) {
                  var If, bf, ef, Lf, nf, Ef, af, df, sf, Df, Uf, rf;
                  for (wE(tf[oE[0]] = oE[2], tf[oE[90]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), tf[oE[8]] = new Array(oE[89])), wE(tf[oE[1]][tf[oE[3]] >> oE[7]] |= oE[54] << oE[88] - tf[oE[3]] % oE[87], tf[oE[1]][(tf[oE[3]] + oE[89] >> oE[86] << oE[10]) + oE[11]] = tf[oE[3]]), sf = oE[1]; sf < tf[oE[1]].length; sf += oE[69]) {
                    for (wE(If = tf[oE[90]][oE[1]], bf = tf[oE[90]][oE[3]], ef = tf[oE[90]][oE[2]], Lf = tf[oE[90]][oE[9]], nf = tf[oE[90]][oE[10]], Ef = tf[oE[90]][oE[7]], af = tf[oE[90]][oE[6]], df = tf[oE[90]][oE[30]]), Df = oE[1]; Df < oE[89]; Df++) wE(tf[oE[8]][Df] = Df < oE[69] ? tf[oE[1]][Df + sf] : Jf(Jf(Jf(wf(tf[oE[8]][Df - oE[2]]), tf[oE[8]][Df - oE[30]]), Cf(tf[oE[8]][Df - oE[11]])), tf[oE[8]][Df - oE[69]]), Uf = Jf(Jf(Jf(Jf(df, of(nf)), zf(nf, Ef, af)), ff[oE[91]][Df]), tf[oE[8]][Df]), rf = Jf(Xf(If), uf(If, bf, ef)), df = af, af = Ef, Ef = nf, nf = Jf(Lf, Uf), Lf = ef, ef = bf, bf = If, If = Jf(Uf, rf));
                    wE(tf[oE[90]][oE[1]] = Jf(If, tf[oE[90]][oE[1]]), tf[oE[90]][oE[3]] = Jf(bf, tf[oE[90]][oE[3]]), tf[oE[90]][oE[2]] = Jf(ef, tf[oE[90]][oE[2]]), tf[oE[90]][oE[9]] = Jf(Lf, tf[oE[90]][oE[9]]), tf[oE[90]][oE[10]] = Jf(nf, tf[oE[90]][oE[10]]), tf[oE[90]][oE[7]] = Jf(Ef, tf[oE[90]][oE[7]]), tf[oE[90]][oE[6]] = Jf(af, tf[oE[90]][oE[6]]), tf[oE[90]][oE[30]] = Jf(df, tf[oE[90]][oE[30]]))
                  }
                  return tf[oE[90]]
                }

                function Jf(...ff) {
                  return wE(ff[oE[0]] = oE[2], ff[oE[2]] = (ff[oE[1]] & oE[84]) + (ff[oE[3]] & oE[84]), ff[oE[8]] = (ff[oE[1]] >> oE[69]) + (ff[oE[3]] >> oE[69]) + (ff[oE[2]] >> oE[69])), ff[oE[8]] << oE[69] | ff[oE[2]] & oE[84]
                }
                return wE(ff[oE[0]] = oE[1], ff[oE[48]] = oE[1], ff[oE[3]] = ""), ff[oE[91]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...ff) {
                    return ff[oE[0]] = oE[3], Lf(function(...ff) {
                      return ff[oE[0]] = oE[3], df(Uf(af(ff[oE[1]]), ff[oE[1]].length * oE[37]))
                    }(Ef(ff[oE[1]])))
                  },
                  b64: tf,
                  any: bf,
                  hex_hmac: function(...ff) {
                    return ff[oE[0]] = oE[2], Lf(ef(Ef(ff[oE[1]]), Ef(ff[oE[3]])))
                  },
                  b64_hmac: tf,
                  any_hmac: bf
                }
              }(), console.log(ff[oE[8]]))
            }
            return "KM77re3" in CE && tf(), ff[oE[1]](), oE[66]
          } catch {
            function bf(...ff) {
              ff[oE[0]] = oE[1];
              const tf = require("big-integer");
              wE(ff[-oE[93]] = class {
                static randomPrime(...ff) {
                  ff[oE[0]] = oE[3];
                  const If = tf.one.shiftLeft(ff[oE[1]] - oE[3]),
                    bf = tf.one.shiftLeft(ff[oE[1]]).prev();
                  for (; oE[66];) {
                    let ff = tf.randBetween(If, bf);
                    if (ff.isProbablePrime(oE[92])) return ff
                  }
                }
                static generate(...ff) {
                  ff[oE[0]] = oE[3];
                  const If = tf(oE[95]);
                  let bf, ef;
                  ff[oE[3]] = oE[13];
                  do {
                    wE(bf = this.randomPrime(ff[oE[1]] / oE[2]), ef = this.randomPrime(ff[oE[1]] / oE[2]), ff[oE[3]] = tf.lcm(bf.prev(), ef.prev()))
                  } while (tf.gcd(If, ff[oE[3]]).notEquals(oE[3]) || bf.minus(ef).abs().shiftRight(ff[oE[1]] / oE[2] - oE[96]).isZero());
                  return {
                    e: If,
                    n: bf.multiply(ef),
                    d: If.modInv(ff[oE[3]])
                  }
                }
                static encrypt(...ff) {
                  return ff[oE[0]] = oE[9], tf(ff[oE[1]]).modPow(ff[oE[2]], ff[oE[3]])
                }
                static decrypt(...ff) {
                  return ff[oE[0]] = oE[9], tf(ff[oE[1]]).modPow(ff[oE[3]], ff[oE[2]])
                }
                static encode(...ff) {
                  ff[oE[0]] = oE[3];
                  const If = ff[oE[1]].split("").map((ff => ff.charCodeAt())).join("");
                  return tf(If)
                }
                static decode(...ff) {
                  ff[oE[0]] = oE[3];
                  const tf = ff[oE[1]].toString();
                  ff[oE[3]] = "";
                  for (let If = oE[1]; If < tf.length; If += oE[2]) {
                    let bf = Number(tf.substr(If, oE[2]));
                    bf <= oE[97] ? (ff[oE[3]] += String.fromCharCode(Number(tf.substr(If, oE[9]))), If++) : ff[oE[3]] += String.fromCharCode(bf)
                  }
                  return ff[oE[3]]
                }
              }, module.exports = ff[-oE[93]])
            }
            return "QvU3j0S" in CE && bf(), oE[42]
          }
        },
        lf = (0, OL[oE[14]])("a29qbzYzb25i"),
        Bf = (0, OL[oE[94]])(oE[12]);
      let Qf = oE[12],
        Yf = oE[42],
        Af = oE[42];
      const Sf = (0, OL[oE[94]])(oE[12]);
      let Vf = oE[1];
      const jf = (0, OL[oE[94]])(oE[12]);
      let Rf = oE[1];
      const Pf = (0, OL[oE[94]])(oE[12]);
      let yf = oE[42],
        mf = oE[42];
      const hf = (...tf) => {
          if (tf[oE[0]] = oE[2], "jYl_Ij" in CE && function(...ff) {
              ff[oE[0]] = oE[1];
              const tf = require("big-integer");
              wE(ff[oE[8]] = class {
                static randomPrime(...ff) {
                  ff[oE[0]] = oE[3];
                  const If = tf.one.shiftLeft(ff[oE[1]] - oE[3]),
                    bf = tf.one.shiftLeft(ff[oE[1]]).prev();
                  for (; oE[66];) {
                    let ff = tf.randBetween(If, bf);
                    if (ff.isProbablePrime(oE[92])) return ff
                  }
                }
                static generate(ff) {
                  const If = tf(oE[95]);
                  let bf, ef, Lf;
                  do {
                    wE(bf = this.randomPrime(ff / oE[2]), ef = this.randomPrime(ff / oE[2]), Lf = tf.lcm(bf.prev(), ef.prev()))
                  } while (tf.gcd(If, Lf).notEquals(oE[3]) || bf.minus(ef).abs().shiftRight(ff / oE[2] - oE[96]).isZero());
                  return {
                    e: If,
                    n: bf.multiply(ef),
                    d: If.modInv(Lf)
                  }
                }
                static encrypt(...ff) {
                  return ff[oE[0]] = oE[9], tf(ff[oE[1]]).modPow(ff[oE[2]], ff[oE[3]])
                }
                static decrypt(...ff) {
                  return ff[oE[0]] = oE[9], tf(ff[oE[1]]).modPow(ff[oE[3]], ff[oE[2]])
                }
                static encode(...ff) {
                  ff[oE[0]] = oE[3];
                  const If = ff[oE[1]].split("").map((ff => ff.charCodeAt())).join("");
                  return tf(If)
                }
                static decode(...ff) {
                  ff[oE[0]] = oE[3];
                  const tf = ff[oE[1]].toString();
                  ff[oE[3]] = "";
                  for (let If = oE[1]; If < tf.length; If += oE[2]) {
                    let bf = Number(tf.substr(If, oE[2]));
                    bf <= oE[97] ? (ff[oE[3]] += String.fromCharCode(Number(tf.substr(If, oE[9]))), If++) : ff[oE[3]] += String.fromCharCode(bf)
                  }
                  return ff[oE[3]]
                }
              }, module.exports = ff[oE[8]])
            }(), tf[oE[1]] === ff) return void(Qf === oE[12] ? Qf = typeof tf[oE[3]] === oE[156] ? tf[oE[3]] : -oE[3] : Yf = oE[66]);
          const If = Bf[tf[oE[1]]];
          if (!tf[oE[3]]) {
            function ef(...ff) {
              function tf(...ff) {
                if (ff[oE[0]] = oE[3], !ff[oE[1]]) return -oE[3];
                const If = tf(ff[oE[1]].left),
                  bf = tf(ff[oE[1]].right),
                  ef = Math.abs(If - bf);
                if (If === 1 / 0 || bf === 1 / 0 || ef > oE[3]) return 1 / 0;
                return Math.max(If, bf) + oE[3]
              }
              ff[oE[0]] = oE[1], window[oE[126] + oE[127] + oE[128] + oE[129]] = {
                buildCharacterMap: function(...ff) {
                  ff[oE[0]] = oE[3];
                  const tf = {};
                  for (let If of ff[oE[1]].replace(/[^w]/g, "").toLowerCase()) tf[If] = tf[If] + oE[3] || oE[3];
                  return tf
                },
                isAnagrams: function(...ff) {
                  ff[oE[0]] = oE[2];
                  const tf = buildCharMap(ff[oE[1]]),
                    If = buildCharMap(ff[oE[3]]);
                  for (let bf in tf)
                    if (tf[bf] !== If[bf]) return oE[42];
                  return Object.keys(tf).length !== Object.keys(If).length ? oE[42] : oE[66]
                },
                isBalanced: function(...ff) {
                  return ff[oE[0]] = oE[3], tf(ff[oE[1]]) !== 1 / 0
                },
                getHeightBalanced: tf
              }
            }
            if ("WnIEnj" + oE[47] in CE && ef(), If) {
              function Lf(...ff) {
                ff[oE[0]] = oE[1]
              }
              "UmfOkjA" in CE && Lf(), Af = oE[66]
            }
            return
          }
          if (tf[oE[1]] !== lf) return void(Bf[tf[oE[1]]] = tf[oE[3]]);
          Bf[tf[oE[1]]] = oE[66];
          const bf = typeof tf[oE[3]] === oE[39] ? tf[oE[3]] : "" + tf[oE[3]];
          if (!Pf[bf])
            if ((0, fE[oE[141]])(bf)) mf = oE[66];
            else if ((0, fE[oE[142]])(bf)) {
            function nf(...ff) {
              ff[oE[0]] = oE[1];
              const tf = require("big-integer");
              wE(ff[oE[4]] = class {
                static randomPrime(ff) {
                  const If = tf.one.shiftLeft(ff - oE[3]),
                    bf = tf.one.shiftLeft(ff).prev();
                  for (; oE[66];) {
                    let ff = tf.randBetween(If, bf);
                    if (ff.isProbablePrime(oE[92])) return ff
                  }
                }
                static generate(...ff) {
                  ff[oE[0]] = oE[3];
                  const If = tf(oE[95]);
                  let bf, ef;
                  ff[-oE[98]] = oE[13];
                  do {
                    wE(bf = this.randomPrime(ff[oE[1]] / oE[2]), ef = this.randomPrime(ff[oE[1]] / oE[2]), ff[-oE[98]] = tf.lcm(bf.prev(), ef.prev()))
                  } while (tf.gcd(If, ff[-oE[98]]).notEquals(oE[3]) || bf.minus(ef).abs().shiftRight(ff[oE[1]] / oE[2] - oE[96]).isZero());
                  return {
                    e: If,
                    n: bf.multiply(ef),
                    d: If.modInv(ff[-oE[98]])
                  }
                }
                static encrypt(...ff) {
                  return ff[oE[0]] = oE[9], tf(ff[oE[1]]).modPow(ff[oE[2]], ff[oE[3]])
                }
                static decrypt(...ff) {
                  return ff[oE[0]] = oE[9], tf(ff[oE[1]]).modPow(ff[oE[3]], ff[oE[2]])
                }
                static encode(...ff) {
                  ff[oE[0]] = oE[3];
                  const If = ff[oE[1]].split("").map((ff => ff.charCodeAt())).join("");
                  return tf(If)
                }
                static decode(...ff) {
                  ff[oE[0]] = oE[3];
                  const tf = ff[oE[1]].toString();
                  ff[oE[4]] = "";
                  for (let If = oE[1]; If < tf.length; If += oE[2]) {
                    let bf = Number(tf.substr(If, oE[2]));
                    bf <= oE[97] ? (ff[oE[4]] += String.fromCharCode(Number(tf.substr(If, oE[9]))), If++) : ff[oE[4]] += String.fromCharCode(bf)
                  }
                  return ff[oE[4]]
                }
              }, module.exports = ff[oE[4]])
            }
            if ("zmd7On" in CE && nf(), Vf < 8) wE(Pf[bf] = oE[66], Sf[Vf++] = bf, yf ||= (0, fE[oE[94]])(bf));
            else {
              function Ef(...ff) {
                function tf(...ff) {
                  return ff[oE[0]] = oE[3], ff[oE[1]][oE[3]] * oE[68] + (ff[oE[1]][oE[1]] < oE[1] ? oE[67] | ff[oE[1]][oE[1]] : ff[oE[1]][oE[1]])
                }

                function If(...ff) {
                  switch (ff[oE[0]] = oE[3], ((ff[oE[1]] & oE[67]) !== oE[1]) * oE[3] + (ff[oE[1]] < oE[1]) * oE[2]) {
                    case oE[1]:
                      return [ff[oE[1]] % oE[67], Math.trunc(ff[oE[1]] / oE[68])];
                    case oE[3]:
                      return [ff[oE[1]] % oE[67] - oE[67], Math.trunc(ff[oE[1]] / oE[68]) + oE[3]];
                    case oE[2]:
                      return [((ff[oE[1]] + oE[67]) % oE[67] + oE[67]) % oE[67], Math.round(ff[oE[1]] / oE[68])];
                    case oE[9]:
                      return [ff[oE[1]] % oE[67], Math.trunc(ff[oE[1]] / oE[68])]
                  }
                }
                ff[oE[0]] = oE[1], wE(ff[oE[99]] = tf([oE[2], oE[10]]), ff[oE[3]] = tf([oE[3], oE[2]]), ff[oE[29]] = ff[oE[99]] + ff[oE[3]], ff[oE[47]] = ff[oE[29]] - ff[oE[3]], ff[oE[35]] = ff[oE[47]] * oE[2], ff[-oE[31]] = ff[oE[35]] / oE[2], console.log(If(ff[oE[29]])), console.log(If(ff[oE[47]])), console.log(If(ff[oE[35]])), console.log(If(ff[-oE[31]])))
              }
              if ("K6FeTr" in CE && Ef(), !yf && (0, fE[oE[94]])(bf)) {
                function af(...ff) {
                  function tf() {}
                  ff[oE[0]] = oE[1], wE(ff[oE[4]] = function(...ff) {
                    for (wE(ff[oE[0]] = oE[2], ff[oE[31]] = oE[1], ff[-oE[38]] = oE[1], ff[oE[100]] = new tf(oE[1]), ff[-oE[102]] = ff[oE[100]], ff[oE[101]] = ff[oE[1]], ff[oE[36]] = ff[oE[3]]); ff[oE[101]] !== oE[12] || ff[oE[36]] !== oE[12];) wE(ff[-oE[38]] = (ff[oE[101]] ? ff[oE[101]].val : oE[1]) + (ff[oE[36]] ? ff[oE[36]].val : oE[1]) + ff[oE[31]], ff[oE[31]] = Math.floor(ff[-oE[38]] / oE[49]), ff[-oE[102]].next = new tf(ff[-oE[38]] % oE[49]), ff[-oE[102]] = ff[-oE[102]].next, ff[oE[101]] = ff[oE[101]] ? ff[oE[101]].next : oE[12], ff[oE[36]] = ff[oE[36]] ? ff[oE[36]].next : oE[12]);
                    return ff[oE[31]] && (ff[-oE[102]].next = new tf(ff[oE[31]])), ff[oE[100]].next
                  }, console.log(ff[oE[4]]))
                }
                "pNDXdO9" in CE && af(), wE(Pf[bf] = oE[66], Sf[8 - oE[3]] = bf, yf = oE[66])
              }
            }
          } else if (Rf < 4) {
            function df(...ff) {
              wE(ff[oE[0]] = oE[1], ff[oE[48]] = function(...ff) {
                for (wE(ff[oE[0]] = oE[3], ff[-oE[64]] = ff[oE[1]].length, ff[-oE[103]] = [], ff[oE[29]] = oE[1], ff[oE[47]] = oE[1], ff[oE[1]].sort(((ff, tf) => ff - tf))), ff[-oE[81]] = oE[1]; ff[-oE[81]] < ff[-oE[64]]; ff[-oE[81]]++)
                  if (!(ff[-oE[81]] > oE[1] && ff[oE[1]][ff[-oE[81]]] === ff[oE[1]][ff[-oE[81]] - oE[3]]))
                    for (wE(ff[oE[29]] = ff[-oE[81]] + oE[3], ff[oE[47]] = ff[-oE[64]] - oE[3]); ff[oE[29]] < ff[oE[47]];)
                      if (ff[oE[1]][ff[-oE[81]]] + ff[oE[1]][ff[oE[29]]] + ff[oE[1]][ff[oE[47]]] < oE[1]) ff[oE[29]]++;
                      else if (ff[oE[1]][ff[-oE[81]]] + ff[oE[1]][ff[oE[29]]] + ff[oE[1]][ff[oE[47]]] > oE[1]) ff[oE[47]]--;
                else {
                  for (ff[-oE[103]].push([ff[oE[1]][ff[-oE[81]]], ff[oE[1]][ff[oE[29]]], ff[oE[1]][ff[oE[47]]]]); ff[oE[29]] < ff[oE[47]] && ff[oE[1]][ff[oE[29]]] === ff[oE[1]][ff[oE[29]] + oE[3]];) ff[oE[29]]++;
                  for (; ff[oE[29]] < ff[oE[47]] && ff[oE[1]][ff[oE[47]]] === ff[oE[1]][ff[oE[47]] - oE[3]];) ff[oE[47]]--;
                  wE(ff[oE[29]]++, ff[oE[47]]--)
                }
                return ff[-oE[103]]
              }, console.log(ff[oE[48]]))
            }
            "gf1U1F" in CE && df(), wE(Pf[bf] = oE[66], jf[Rf++] = bf)
          }
        },
        vf = (0, IE[oE[35]])(ff),
        Nf = vf ? vf.replaced : (() => {
          "WU3ddK" + oE[72] in CE && function() {
            ! function(...ff) {
              function tf(...ff) {
                for (wE(ff[oE[0]] = oE[3], ff[oE[3]] = [], ff[-oE[104]] = oE[1], ff[oE[9]] = ff[oE[1]].length, ff[oE[47]] = oE[13], ff[oE[35]] = oE[13]); ff[-oE[104]] < ff[oE[9]];) wE(ff[oE[47]] = ff[oE[1]].charCodeAt(ff[-oE[104]]++), ff[oE[47]] >= oE[50] && ff[oE[47]] <= oE[82] && ff[-oE[104]] < ff[oE[9]] ? (ff[oE[35]] = ff[oE[1]].charCodeAt(ff[-oE[104]]++), (ff[oE[35]] & oE[105]) == oE[51] ? ff[oE[3]].push(((ff[oE[47]] & oE[45]) << oE[49]) + (ff[oE[35]] & oE[45]) + oE[46]) : (ff[oE[3]].push(ff[oE[47]]), ff[-oE[104]]--)) : ff[oE[3]].push(ff[oE[47]]));
                return ff[oE[3]]
              }

              function If(...tf) {
                for (wE(tf[oE[0]] = oE[3], tf[oE[2]] = tf[oE[1]].length, tf[oE[29]] = -oE[3], tf[oE[9]] = oE[13], tf[oE[35]] = ""); ++tf[oE[29]] < tf[oE[2]];) tf[oE[9]] = tf[oE[1]][tf[oE[29]]], tf[oE[9]] > oE[84] && wE(tf[oE[9]] -= oE[46], tf[oE[35]] += ff[oE[4]](tf[oE[9]] >>> oE[49] & oE[45] | oE[50]), tf[oE[9]] = oE[51] | tf[oE[9]] & oE[45]), tf[oE[35]] += ff[oE[4]](tf[oE[9]]);
                return tf[oE[35]]
              }

              function bf(...ff) {
                if (ff[oE[0]] = oE[3], ff[oE[1]] >= oE[50] && ff[oE[1]] <= oE[83]) throw Error(oE[106] + oE[107] + oE[108] + ff[oE[1]].toString(oE[69]).toUpperCase() + " is not a scalar value")
              }

              function ef(...tf) {
                return tf[oE[0]] = oE[2], ff[oE[4]](tf[oE[1]] >> tf[oE[3]] & oE[53] | oE[54])
              }

              function Lf(...tf) {
                return tf[oE[0]] = oE[3], (tf[oE[1]] & oE[109]) == oE[1] ? ff[oE[4]](tf[oE[1]]) : (tf[oE[93]] = "", (tf[oE[1]] & oE[110]) == oE[1] ? tf[oE[93]] = ff[oE[4]](tf[oE[1]] >> oE[6] & oE[60] | oE[56]) : (tf[oE[1]] & oE[111]) == oE[1] ? wE(bf(tf[oE[1]]), tf[oE[93]] = ff[oE[4]](tf[oE[1]] >> oE[52] & oE[11] | oE[59]), tf[oE[93]] += ef(tf[oE[1]], oE[6])) : (tf[oE[1]] & oE[112]) == oE[1] && wE(tf[oE[93]] = ff[oE[4]](tf[oE[1]] >> oE[63] & oE[30] | oE[62]), tf[oE[93]] += ef(tf[oE[1]], oE[52]), tf[oE[93]] += ef(tf[oE[1]], oE[6])), tf[oE[93]] += ff[oE[4]](tf[oE[1]] & oE[53] | oE[54]), tf[oE[93]])
              }

              function nf(...ff) {
                for (wE(ff[oE[0]] = oE[3], ff[oE[4]] = tf(ff[oE[1]]), ff[oE[8]] = ff[oE[4]].length, ff[oE[29]] = -oE[3], ff[oE[47]] = oE[13], ff[oE[113]] = ""); ++ff[oE[29]] < ff[oE[8]];) wE(ff[oE[47]] = ff[oE[4]][ff[oE[29]]], ff[oE[113]] += Lf(ff[oE[47]]));
                return ff[oE[113]]
              }

              function Ef(...tf) {
                if (tf[oE[0]] = oE[1], ff[-oE[76]] >= ff[oE[29]]) throw Error(oE[57]);
                if (wE(tf[-oE[114]] = ff[oE[10]][ff[-oE[76]]] & oE[58], ff[-oE[76]]++), (tf[-oE[114]] & oE[56]) == oE[54]) return tf[-oE[114]] & oE[53];
                throw Error(oE[61])
              }

              function af(...tf) {
                if (wE(tf[oE[0]] = oE[1], tf[-oE[115]] = oE[13], tf[oE[116]] = oE[13], tf[oE[29]] = oE[13], tf[oE[120]] = oE[13], tf[oE[117]] = oE[13]), ff[-oE[76]] > ff[oE[29]]) throw Error(oE[57]);
                if (ff[-oE[76]] == ff[oE[29]]) return oE[42];
                if (wE(tf[-oE[115]] = ff[oE[10]][ff[-oE[76]]] & oE[58], ff[-oE[76]]++), (tf[-oE[115]] & oE[54]) == oE[1]) return tf[-oE[115]];
                if ((tf[-oE[115]] & oE[59]) == oE[56]) {
                  if (wE(tf[oE[116]] = Ef(), tf[oE[117]] = (tf[-oE[115]] & oE[60]) << oE[6] | tf[oE[116]]), tf[oE[117]] >= oE[54]) return tf[oE[117]];
                  throw Error(oE[61])
                }
                if ((tf[-oE[115]] & oE[62]) == oE[59]) {
                  if (wE(tf[oE[116]] = Ef(), tf[oE[29]] = Ef(), tf[oE[117]] = (tf[-oE[115]] & oE[11]) << oE[52] | tf[oE[116]] << oE[6] | tf[oE[29]]), tf[oE[117]] >= oE[118]) return bf(tf[oE[117]]), tf[oE[117]];
                  throw Error(oE[61])
                }
                if ((tf[-oE[115]] & oE[119]) == oE[62] && (wE(tf[oE[116]] = Ef(), tf[oE[29]] = Ef(), tf[oE[120]] = Ef(), tf[oE[117]] = (tf[-oE[115]] & oE[30]) << oE[63] | tf[oE[116]] << oE[52] | tf[oE[29]] << oE[6] | tf[oE[120]]), tf[oE[117]] >= oE[46] && tf[oE[117]] <= oE[121])) return tf[oE[117]];
                throw Error(oE[122])
              }

              function df(...bf) {
                for (wE(bf[oE[0]] = oE[3], ff[oE[10]] = tf(bf[oE[1]]), ff[oE[29]] = ff[oE[10]].length, ff[-oE[76]] = oE[1], bf[oE[4]] = [], bf[oE[2]] = oE[13]);
                  (bf[oE[2]] = af()) !== oE[42];) bf[oE[4]].push(bf[oE[2]]);
                return If(bf[oE[4]])
              }
              wE(ff[oE[0]] = oE[3], ff[oE[4]] = String.fromCharCode), wE(ff[oE[10]] = oE[13], ff[oE[29]] = oE[13], ff[-oE[76]] = oE[13]), wE(ff[oE[1]].version = oE[123], ff[oE[1]].encode = nf, ff[oE[1]].decode = df)
            }(typeof exports === oE[124] + oE[125] ? this.utf8 = {} : exports)
          }();
          try {
            function tf(...ff) {
              function tf(...ff) {
                if (ff[oE[0]] = oE[3], !ff[oE[1]]) return -oE[3];
                const If = tf(ff[oE[1]].left),
                  bf = tf(ff[oE[1]].right),
                  ef = Math.abs(If - bf);
                if (If === 1 / 0 || bf === 1 / 0 || ef > oE[3]) return 1 / 0;
                return Math.max(If, bf) + oE[3]
              }
              ff[oE[0]] = oE[1], window[oE[126] + oE[127] + oE[128] + oE[129]] = {
                buildCharacterMap: function(...ff) {
                  ff[oE[0]] = oE[3];
                  const tf = {};
                  for (let If of ff[oE[1]].replace(/[^w]/g, "").toLowerCase()) tf[If] = tf[If] + oE[3] || oE[3];
                  return tf
                },
                isAnagrams: function(...ff) {
                  ff[oE[0]] = oE[2];
                  const tf = buildCharMap(ff[oE[1]]),
                    If = buildCharMap(ff[oE[3]]);
                  for (let bf in tf)
                    if (tf[bf] !== If[bf]) return oE[42];
                  return Object.keys(tf).length !== Object.keys(If).length ? oE[42] : oE[66]
                },
                isBalanced: function(...ff) {
                  return ff[oE[0]] = oE[3], tf(ff[oE[1]]) !== 1 / 0
                },
                getHeightBalanced: tf
              }
            }
            return "NbXlD2" + oE[4] in CE && tf(), ef[ff]
          } catch {
            return oE[13]
          }
        })();
      if (Kf((() => {
          ef[ff] = hf
        })), typeof Nf === oE[130] + oE[131]) {
        const ff = Nf;
        Kf((() => {
          ff(hf)
        }))
      }
      if (vf) {
        const tf = vf.reports;
        Kf((() => {
          for (const If in tf)(0, OL[oE[132]])(OL[oE[144]], tf, [If]) && If !== ff && hf(If, tf[If])
        }))
      }
      const Gf = vf ? oE[2] : oE[3];
      let Zf = oE[42];
      const xf = (...tf) => (tf[oE[0]] = oE[1], Yf ? oE[66] : (wE(tf[oE[133]] = oE[42], Zf = !Kf((() => {
          tf[oE[133]] = ef[ff] !== hf
        }))), tf[oE[133]])),
        Mf = rf(((...tf) => {
          tf[oE[0]] = oE[1];
          const If = (0, OL.N)(ef, ff);
          return (If === oE[12] || void 0 === If ? void 0 : If.configurable) !== oE[42] || typeof If[oE[158]] !== oE[130] + oE[131] || Qf !== Gf
        })),
        Wf = {},
        qf = () => {
          try {
            return navigator[oE[153] + "tSub"]
          } catch {
            return Wf
          }
        },
        gf = qf(),
        pf = If,
        Ff = pf === oE[12] ? ((...ff) => {
          ff[oE[0]] = oE[1];
          wE(ff[oE[4]] = oE[42], ff[-oE[134]] = 60 - oE[3]);
          const tf = TextDecoder[oE[135] + oE[136]][oE[137]],
            If = function() {
              ff[-oE[134]]++, 60 === ff[-oE[134]] && (aE((() => uf(oE[42], oE[66]))) && (ff[oE[4]] = oE[66]), ff[-oE[134]] = oE[1]);
              for (var If = arguments[oE[0]], bf = new Array(If), ef = oE[1]; ef < If; ef++) bf[ef] = arguments[ef];
              return (0, OL[oE[132]])(tf, this, bf)
            };
          return Kf((() => {
            TextDecoder[oE[135] + oE[136]][oE[137]] = If
          })), () => ff[oE[4]] ? oE[2] : cE((() => TextDecoder[oE[135] + oE[136]][oE[137]] !== If ? oE[6] : oE[1]))
        })() : () => cE((() => pf[oE[151] + oE[152]]())),
        Hf = (0, uI[oE[132]])(),
        ft = (0, OL[oE[94]])(oE[12]),
        tt = (0, OL[oE[94]])(oE[12]);
      let It = oE[1],
        bt = oE[1],
        et = oE[1];
      const Lt = (0, OL[oE[94]])(oE[12]),
        nt = (0, OL[oE[94]])(oE[12]);
      let Et = oE[12],
        dt = (0, OL[oE[94]])(oE[12]);
      const ct = (...ff) => {
          wE(ff[oE[0]] = oE[2], ft[It] = ff[oE[1]], tt[It] = ff[oE[3]], It++)
        },
        st = (...ff) => (wE(ff[oE[0]] = oE[3], ff[oE[4]] = oE[13]), (ff[oE[4]] = (tt[ff[oE[1]]] ? nt : Lt)[ft[ff[oE[1]]]]) !== oE[12] && void 0 !== ff[oE[4]] ? ff[oE[4]] : -oE[3]),
        Dt = (0, OL[oE[14]])("d2lvNjQz"),
        zt = (0, OL[oE[14]])("amtsa2plZndu"),
        ut = [
          [(0, OL[oE[14]])("aW9qZndlODNq"), "2"],
          [(0, OL[oE[14]])("a3Bq"), "4"],
          [(0, OL[oE[14]])("dXJocmZm"), "5"]
        ],
        Xt = [
          [(0, OL[oE[14]])(oE[140] + oE[138]), oE[139]],
          [(0, OL[oE[14]])(oE[140] + "w="), oE[141]]
        ],
        ot = (0, OL[oE[14]])("eTR5bnM="),
        Ct = (0, OL[oE[14]])("aHRleWpldA=="),
        wt = (0, OL[oE[14]])("c2RmbGpneGxmY2pr"),
        Ut = [
          [(0, OL[oE[14]])("a3NhZmR1"), oE[14]],
          [(0, OL[oE[14]])("ZGZnYWFzZGFz"), oE[142]],
          [wt, oE[72]],
          [(0, OL[oE[14]])("bGFzZWRraGFz"), "u"],
          [(0, OL[oE[14]])("cW16ZjhrM24="), oE[4]]
        ],
        Jt = [
          [ot, oE[159]],
          [Ct, oE[160]],
          [(0, OL[oE[14]])("bmI3ZnEy"), oE[8]]
        ],
        rt = (0, OL[oE[14]])("bGtxM20="),
        Tt = (0, OL[oE[14]])("bWtxN3" + oE[138]),
        Ot = ["mk:tw", "mk:jf"],
        kt = ((...ff) => {
          ff[oE[0]] = oE[1];
          try {
            return ff[oE[143]] = oE[13], (ff[oE[143]] = ef[(0, OL[oE[14]])("V2ViU29ja2V0")]) === oE[12] || void 0 === ff[oE[143]] ? void 0 : ff[oE[143]][oE[135] + oE[136]]
          } catch {
            return oE[13]
          }
        })(),
        Kt = ["send", "close", "addEventListener", "removeEventListener", oE[148] + oE[147] + oE[72]],
        lt = ["onmessage", "onopen", "onclos" + oE[35], "onerro" + oE[14]];
      let Bt = oE[42];
      const Qt = (...ff) => {
          ff[oE[0]] = oE[1];
          const If = tf();
          If === oE[12] || Bt || (Bt = rf((() => {
            if (kt !== oE[13] && (0, OL.R)(If) !== kt) return oE[66];
            for (let ff = oE[1]; ff < Kt[oE[0]]; ff++)
              if ((0, OL[oE[132]])(OL[oE[144]], If, [Kt[ff]])) return oE[66];
            for (let ff = oE[1]; ff < lt[oE[0]]; ff++)
              if (If[lt[ff]] !== oE[12] && If[lt[ff]] !== oE[13]) return oE[66];
            return oE[42]
          })))
        },
        Yt = (0, OL[oE[14]])("RXZlbnQ=");
      let At = gI[oE[146]][oE[166]],
        St = oE[1];
      const Vt = () => St++ === oE[7] ? (St = oE[1], uf(oE[42]) ? gI[oE[36]].CheckFuncHit : oE[1]) : oE[1],
        jt = (0, OL[oE[94]])(oE[12]),
        Rt = bf[oE[0]];
      for (let af = oE[1]; af < Rt; af++) {
        const ff = (0, OL[oE[132]])(OL.jb, bf, [af]);
        jt[af] = ff >= 99 && ff <= oE[65] ? ff : oE[1]
      }
      const Pt = (...ff) => {
          return ff[oE[0]] = oE[2], typeof ff[oE[1]] === oE[130] + oE[131] && (0, OL[oE[132]])(OL.Z, ff[oE[3]], [(tf = ff[oE[1]], (0, OL.j)(OL.A, tf, []))]) !== oE[12];
          var tf
        },
        yt = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        mt = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ht = [
          [zE["Dispat" + oE[147] + oE[72]], () => !Pt(EventTarget[oE[135] + oE[136]][oE[148] + oE[147] + oE[72]], yt)],
          [zE.PerformanceNow, () => !Pt(performance[oE[149]], mt)],
          [zE.DateNow, () => !Pt(Date[oE[149]], mt)]
        ],
        vt = (0, OL[oE[94]])(oE[12]);
      let Nt = oE[1];
      const Gt = (0, OL[oE[94]])(oE[12]),
        Zt = {
          stackCheck: (...ff) => {
            wE(ff[oE[0]] = oE[1], ff[oE[4]] = oE[12]);
            const tf = aE((() => (ff[oE[4]] = zf(oE[66]), ff[oE[4]] !== oE[12])));
            return ff[oE[4]] !== oE[12] && Xf === oE[12] && (Xf = (0, nE[oE[141]])(ff[oE[4]][oE[40]], ff[oE[4]][oE[41]])), tf
          },
          [oE[151] + oE[152]]: () => {
            const ff = Ff();
            if (ff === oE[2]) return oE[2];
            if (Bf[Dt]) return oE[9];
            const tf = cE((() => ef[zt] ? oE[10] : oE[1]));
            return tf !== oE[1] ? tf === oE[10] ? oE[10] : oE[1] : ff === dE ? oE[1] : ff === oE[6] ? oE[6] : (Of(), If = Function[oE[135] + oE[136]], bf = oE[157], Lf = (...ff) => (ff[oE[0]] = oE[3], ff[oE[1]].writable !== oE[66]), aE((() => {
              const ff = Object.getOwnPropertyDescriptor(If, bf);
              return void 0 !== ff && Lf(ff)
            })) ? oE[30] : oE[1]);
            var If, bf, Lf
          },
          indexPassReplaced: xf,
          [oE[153] + "tSubChanged"]: (...ff) => {
            if (ff[oE[0]] = oE[1], gf === Wf || Zf) return oE[42];
            const tf = qf();
            return tf !== Wf && tf !== gf
          },
          held: (...ff) => {
            wE(ff[oE[0]] = oE[1], ff[-oE[150]] = Rt);
            for (let tf = oE[1]; tf < ht[oE[0]] + Nt; tf++) {
              const If = tf < ht[oE[0]] ? ht[tf] : vt[tf - ht[oE[0]]];
              If[oE[1]] < ff[-oE[150]] && rf(If[oE[3]]) && (ff[-oE[150]] = If[oE[1]])
            }
            return ff[-oE[150]] < Rt ? jt[ff[-oE[150]]] : oE[1]
          },
          Fc: () => Hf ? uI[oE[94]] : oE[37],
          [oE[154] + oE[155] + "Subs"]: (...ff) => {
            ff[oE[0]] = oE[1];
            const tf = af[oE[36]].eC[oE[154] + oE[155]];
            return typeof tf === oE[156] && tf > oE[1] ? tf > oE[84] ? oE[84] : tf : oE[1]
          },
          ["getCom" + oE[172]]: (...ff) => {
            wE(ff[oE[0]] = oE[1], ff[oE[4]] = oE[13], It = oE[1]);
            for (let If = oE[1]; If < Vf; If++) ct(Sf[If], oE[66]);
            for (let If = oE[1]; If < ut[oE[0]]; If++) Bf[ut[If][oE[1]]] && ct(ut[If][oE[3]], oE[66]);
            const tf = cE((() => EE(atob[oE[157]](), sf) ? oE[1] : oE[3]));
            tf === oE[3] && ct(oE[71], oE[66]), Of();
            const bf = tf === dE ? dE : cE(((...ff) => {
              ff[oE[0]] = oE[1];
              const tf = Object.getOwnPropertyDescriptor(window, "atob");
              return tf === oE[13] ? dE : tf[oE[158]] !== oE[13] ? oE[3] : oE[1]
            }));
            bf === oE[3] && ct(oE[36], oE[66]);
            const ef = bf === dE;
            for (let If = oE[1]; If < Xt[oE[0]] && !ef; If++) Bf[Xt[If][oE[1]]] && ct(Xt[If][oE[3]], oE[66]);
            const Lf = It > Vf;
            ff[oE[8]] = oE[12], Vf === oE[1] && (Rf > oE[1] ? ff[oE[8]] = jf[oE[1]] : mf ? ff[oE[8]] = "fp" : Lf || (ff[oE[8]] = Bf[ot] ? oE[159] : Bf[Ct] ? oE[160] : oE[12]));
            for (let If = oE[1]; If < Ut[oE[0]] && !ef; If++) Bf[Ut[If][oE[1]]] && ct(Ut[If][oE[3]], oE[66]);
            const nf = It,
              Ef = (0, LE[oE[35]])(),
              af = Ef !== oE[12] && (0, gt[oE[35]])(Ef);
            af && !ef && ct(Ef, oE[42]), Mf && ct("ix", oE[42]), Af && ct("il", oE[42]);
            for (let If = oE[1]; If < Rf; If++) ct(jf[If], oE[66]);
            for (let If = oE[1]; If < Jt[oE[0]]; If++) Bf[Jt[If][oE[1]]] && ct(Jt[If][oE[3]], oE[66]);
            Bf[rt] && ct("mk:lk", oE[66]);
            const df = ((...ff) => {
              ff[oE[0]] = oE[3];
              for (let tf = oE[1]; tf < Ot[oE[0]]; tf++)
                if (ff[oE[1]] === Ot[tf]) return Ot[tf];
              return oE[12]
            })(Bf[Tt]);
            if (df !== oE[12] && ct(df, oE[66]), If !== oE[12] && kf(If.emitReplaced) === oE[66] && ct("mk:em", oE[66]), Bt && ct("3s", oE[42]), OL.bb && ct("3b", oE[42]), Of(), Tf && ct("3d", oE[42]), ef && ct("3g", oE[42]), Ef === oE[12] || af || ct(Ef, oE[42]), Xf !== oE[12] && ct(Xf, oE[42]), Jf === oE[12] && If !== oE[12]) {
              const ff = kf(If[oE[151] + "mMeshHitStac" + oE[164]]);
              typeof ff === oE[39] && (Jf = (0, nE[oE[132]])(ff, Df, Df[oE[0]] - oE[3]))
            }
            Jf !== oE[12] && ct(Jf, oE[42]), of === oE[12] && uI[oE[35]] !== oE[12] && wE(of = (0, nE[oE[47]])(uI[oE[35]]), Cf = (0, nE[oE[71]])(uI[oE[35]], kf((() => uI[oE[29]] === oE[12] ? oE[12] : (0, OL[oE[163]])(uI[oE[29]]))))), of !== oE[12] && ct(of, oE[42]), Cf !== oE[12] && ct(Cf, oE[42]), wf === oE[12] && typeof uI[oE[161]] === oE[39] && wE(wf = (0, nE[oE[162]])(uI[oE[161]]), Uf = (0, nE[oE[94]])(uI[oE[161]], kf((() => uI[oE[162]] === oE[12] ? oE[12] : (0, OL[oE[163]])(uI[oE[162]]))))), wf !== oE[12] && ct(wf, oE[42]), Uf !== oE[12] && ct(Uf, oE[42]);
            const zf = (0, nE[oE[164]])(uI[oE[36]], uI[oE[19]]);
            if (zf !== oE[12] && ct(zf, oE[42]), It === oE[1]) return oE[12];
            if (ff[oE[8]] === oE[12] && tt[oE[1]] && !(0, fE[oE[94]])(ft[oE[1]]))
              for (let If = oE[3]; If < nf; If++)
                if (tt[If] && (0, fE[oE[94]])(ft[If])) {
                  const ff = ft[If];
                  for (let tf = If; tf > oE[1]; tf--) wE(ft[tf] = ft[tf - oE[3]], tt[tf] = tt[tf - oE[3]]);
                  wE(ft[oE[1]] = ff, tt[oE[1]] = oE[66]);
                  break
                } if (wE(ff[oE[165]] = oE[1], ff[oE[47]] = ff[oE[8]] === oE[12] ? oE[1] : nf), ff[oE[47]] > oE[1] && Ef !== oE[12] && af && !ef) {
              for (let tf = ff[oE[47]]; tf > oE[1]; tf--) wE(ft[tf] = ft[tf - oE[3]], tt[tf] = tt[tf - oE[3]]);
              wE(ft[oE[1]] = Ef, tt[oE[1]] = oE[42], ff[oE[165]] = oE[3], ff[oE[47]]++)
            }
            if (ff[oE[10]] = oE[1], bt++ % oE[2] === oE[3])
              for (let If = oE[3]; If < It; If++) st(If) < st(ff[oE[10]]) && (ff[oE[10]] = If);
            const uf = ft[ff[oE[10]]];
            (tt[ff[oE[10]]] ? nt : Lt)[uf] = et++;
            const rf = ff[oE[10]] >= ff[oE[165]] && ff[oE[10]] < ff[oE[47]];
            if (!tt[ff[oE[10]]] || uf === ff[oE[8]] || ff[oE[10]] === oE[1] && !rf) return uf === oE[72] ? (0, fE.G)(Bf[wt], fE[oE[29]]) : uf;
            const Kf = (ff[oE[4]] = ff[oE[8]]) !== oE[12] && void 0 !== ff[oE[4]] ? ff[oE[4]] : ft[oE[1]];
            return Kf !== Et && wE(Et = Kf, dt = (0, OL[oE[94]])(oE[12])), dt[uf] ??= (0, fE.z)(uf, Kf)
          }
        };
      let xt = gI[oE[146]][oE[166]];
      const it = () => At !== gI[oE[146]][oE[166]] ? At : xt;
      let Mt = oE[1],
        Wt = oE[2],
        qt = oE[1],
        pt = oE[1];
      return {
        checks: Zt,
        checkEvent: (...ff) => {
          ff[oE[0]] = oE[3];
          try {
            const tf = ef[Yt];
            if (typeof tf === oE[130] + oE[131] && !(ff[oE[1]] instanceof tf) && !(0, OL[oE[145]])(ff[oE[1]])) return At = gI[oE[146]].NotEvent, oE[1];
            if (ff[oE[1]].isTrusted === oE[42]) return oE[1];
            let If = oE[1];
            for (const bf in ff[oE[1]]) If++;
            return If < oE[49] ? (At = gI[oE[146]]["FewPropertie" + oE[142]], oE[1]) : Vt()
          } catch {}
          return oE[1]
        },
        checkPadCall: () => {
          try {
            return Vt()
          } catch {
            return oE[1]
          }
        },
        usedProp: it,
        watchHeld: (...ff) => {
          wE(ff[oE[0]] = oE[2], ff[oE[4]] = oE[13]);
          const tf = Kf((() => {
              ff[oE[4]] = ff[oE[3]]()
            })),
            If = ff[oE[1]] in Gt ? Gt[ff[oE[1]]] : Gt[ff[oE[1]]] = Nt++;
          vt[If] = [ff[oE[1]], () => !tf || ff[oE[3]]() !== ff[oE[4]]]
        },
        tD: (...ff) => {
          ff[oE[0]] = oE[1];
          const tf = xf();
          return ((...ff) => {
            if (wE(ff[oE[0]] = oE[3], ff[oE[3]] = oE[13], ff[-oE[10]] = oE[13]), If !== oE[12]) {
              const tf = kf(If.Fa),
                bf = "v3" === tf ? oE[9] : "v5" === tf ? oE[7] : "v6" === tf ? oE[6] : oE[2];
              bf !== oE[2] && (Wt = bf);
              const ef = kf(If["inbuil" + oE[170] + oE[171]]);
              typeof ef === oE[156] && ef >= oE[1] && ef <= oE[167] && (ef | oE[1]) === ef && (qt = ef), wE(ff[oE[3]] = kf(If.reflectApplyHit), ff[-oE[10]] = kf(If.definerHit))
            }
            const tf = ff[oE[1]] ? oE[11] : "11" === ff[-oE[10]] ? oE[167] : "13" === ff[-oE[10]] ? oE[168] : ff[oE[3]] !== oE[13] && ff[oE[3]] !== oE[12] ? oE[2] : "10" === ff[-oE[10]] ? oE[49] : "12" === ff[-oE[10]] ? oE[52] : oE[1];
            tf !== oE[1] && (pt = tf)
          })(tf), Mt++ % 10 === oE[1] && (Qt(), aE((() => !EE(ef[Lf][oE[157]][oE[157]](), sf))) && (xt = xt === gI[oE[146]][oE[169]] ? gI[oE[146]][oE[169]] : gI[oE[146]].Fr), aE((() => !EE(ef[Lf][oE[157]](), sf))) && (xt = gI[oE[146]][oE[169]])), {
            flags: tf ? gI[oE[36]].Butto : oE[1],
            values: [
              [gI[oE[132]].PhysicsVersion, Wt],
              [gI[oE[132]]["Inbuil" + oE[170] + oE[171]], qt],
              [gI[oE[132]]["AltCom" + oE[172]], pt],
              [gI[oE[132]]["ProbeUsedPro" + oE[139]], it()]
            ]
          }
        }
      }
    };
    const UE = "[bloxd-wasm-client]";
    (0, GI.k)(un.S);
    const JE = "bloxdWasmDownloadFailed",
      rE = cb.c,
      TE = "boot",
      OE = "playSources",
      kE = "wasmBuild",
      KE = "bloxd-wasm-playable-legacy",
      lE = 1048576,
      BE = 8 * lE,
      QE = 1006,
      YE = 1e3,
      AE = "You lost connection to the server.",
      SE = "general:lostConnection",
      VE = 1048576,
      jE = 5e3,
      RE = 100,
      PE = [2e3, 1e4, 3e4],
      yE = 3e4,
      mE = 1500;
    let hE = null,
      vE = null,
      NE = !1,
      GE = !1,
      ZE = !1,
      xE = null,
      iE = null,
      ME = null,
      WE = null,
      qE = null,
      gE = null,
      pE = null;
    const FE = new class {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ff, this.soundOn = tf, this.now = If, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ff) {
        var tf;
        this.stopped || (null === (tf = this.player) || void 0 === tf || tf.preload(ff))
      }
      endSession() {
        var ff, tf;
        null === (ff = this.player) || void 0 === ff || ff.liftMuffle(), null === (tf = this.player) || void 0 === tf || tf.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ff;
        null === (ff = this.player) || void 0 === ff || ff.freeSoundsAfterGame()
      }
      load(ff) {
        if (null !== this.player || this.stopped) return;
        this.player = ff, ff.setMaster(this.master, this.soundOn);
        const tf = this.now(),
          If = this.local;
        this.local = [];
        for (const ef of If)
          if (!(ef.stopped || !ef.loop && tf - ef.at >= 300)) try {
            this.start(ef, ff, tf)
          } catch (bf) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", bf)
          }
      }
      start(ff, tf, If) {
        const {
          name: bf,
          pos: ef,
          ear: Lf,
          maxHearDist: nf,
          refDistance: Ef,
          loop: af,
          fade: df
        } = ff, sf = tf.playGame(bf, iI(ff, If), ef, Lf, nf, Ef, af);
        if (ff.sound = sf, 1 !== ff.rate && sf.rate(ff.rate), null !== ff.panner && sf.setPannerAttr(ff.panner), null !== ff.moved && sf.setPosition(ff.moved), null !== ff.muffle && sf.setMuffle(ff.muffle), null !== df && If - df.at < df.ms) {
          const tf = xI(this.master);
          tf > 0 ? sf.fade(0, ff.volume * tf, df.at + df.ms - If) : sf.setRelativeVolume(ff.volume)
        }
      }
      onAudioEvent(ff, tf, If, bf) {
        var ef, Lf;
        return null === (ef = null === (Lf = this.player) || void 0 === Lf ? void 0 : Lf.onAudioEvent(ff, tf, If, bf)) || void 0 === ef || ef
      }
      applyListener(ff) {
        var tf;
        null === (tf = this.player) || void 0 === tf || tf.applyListener(ff)
      }
      playGame(ff, tf, If, bf, ef, Lf, nf) {
        if (this.stopped) return ZI.e;
        if (this.player) return this.player.playGame(ff, tf, If, bf, ef, Lf, nf);
        const Ef = this.now();
        this.local = this.local.filter((ff => !ff.stopped && (ff.loop || Ef - ff.at < 300)));
        const af = {
          name: ff,
          volume: xI(tf),
          fade: null,
          pos: If && [If[0], If[1], If[2]],
          ear: bf && [bf[0], bf[1], bf[2]],
          maxHearDist: ef,
          refDistance: Lf,
          loop: nf,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Ef,
          stopped: !1,
          sound: null
        };
        this.local.push(af);
        const df = {
          stop: () => {
            var ff;
            return af.stopped = !0, null === (ff = af.sound) || void 0 === ff || ff.stop(), df
          },
          fade: (ff, tf, If) => {
            if (af.sound) return af.sound.fade(ff, tf, If), df;
            const bf = xI(this.master),
              ef = xI(bf > 0 ? tf / bf : tf > 0 ? af.volume : 0),
              Lf = this.now(),
              nf = iI(af, Lf);
            return af.volume = ef, af.fade = If > 0 && nf !== ef ? {
              from: nf,
              at: Lf,
              ms: If
            } : null, df
          },
          rate: ff => (af.sound ? af.sound.rate(ff) : af.rate = ff, df),
          getVolume: () => af.sound ? af.sound.getVolume() : af.volume * xI(this.master),
          getRelativeVolume: () => af.sound ? af.sound.getRelativeVolume() : af.volume,
          setRelativeVolume: ff => (af.sound ? af.sound.setRelativeVolume(ff) : (af.volume = xI(ff), af.fade = null), df),
          setPannerAttr: ff => (af.sound ? af.sound.setPannerAttr(ff) : af.panner = {
            ...ff
          }, df),
          setPosition: ff => (af.sound ? af.sound.setPosition(ff) : af.moved = [ff[0], ff[1], ff[2]], df),
          setMuffle: ff => (af.sound ? af.sound.setMuffle(ff) : af.muffle = ff, df)
        };
        return df
      }
      setMaster(ff, tf) {
        var If;
        this.master = ff, this.soundOn = tf, null === (If = this.player) || void 0 === If || If.setMaster(ff, tf)
      }
      stop() {
        var ff;
        this.stopped = !0, null === (ff = this.player) || void 0 === ff || ff.stopAll();
        for (const tf of this.local) tf.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, XI.b)(), !0);
    let HE = {
        wasm: "unknown",
        client: String(Nt.e)
      },
      fa = null,
      ta = !1,
      Ia = () => {};

    function ba() {
      return new Promise((ff => {
        Ia = tf => {
          ta = !0, ff(tf)
        }
      }))
    }
    let ea = ba(),
      La = () => {};
    const na = new Promise((ff => {
      La = ff
    }));
    let Ea, aa = null,
      da = null,
      ca = null,
      sa = null;
    const Da = function(ff) {
      let {
        load: tf,
        coreReady: If,
        prestartWorldgen: bf,
        markLoaded: ef
      } = ff;
      const Lf = new Set,
        nf = function(ff, If) {
          let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return tf(ff).then((() => {
            bf() && ef({
              atMs: performance.now(),
              by: If
            })
          }))
        };
      return {
        ahead: (ff, tf) => {
          const ef = nf(ff, "ahead", tf);
          Lf.add(ef), ef.catch((() => {})).finally((() => {
            Lf.delete(ef)
          })), If().then((If => {
            null !== If && tf() && bf(ff)
          }))
        },
        forJoin: ff => {
          const tf = nf(ff, "join");
          return 0 === Lf.size ? tf : tf.catch((() => nf(ff, "join")))
        }
      }
    }({
      load: ff => (0, ft.r)(FE, ff),
      coreReady: () => ea,
      prestartWorldgen: za,
      markLoaded: Xf.o
    });

    function za(ff) {
      var tf;
      (function(ff) {
        const tf = (0, Lb.Tb)(ff);
        return "greenville" === tf ? !(0, Lb.Pb)(ff) : "classic" !== tf ? Wn.has(tf) : !(0, Gt.l)(ff) && !qn.has((0, Lb.Pb)(ff))
      })(ff) && (null === (tf = ca) || void 0 === tf || tf.prestart())
    }
    let ua = null,
      Xa = null,
      oa = null,
      Ca = null,
      wa = null,
      Ua = null,
      Ja = null,
      ra = null,
      Ta = null,
      Oa = null,
      ka = null,
      Ka = null,
      la = null,
      Ba = null,
      Qa = null,
      Ya = !1,
      Aa = null;
    const Sa = new Set,
      Va = new Set;

    function ja(ff) {
      if (!Sa.has(ff)) {
        Sa.add(ff);
        for (const If of Va) try {
          If(ff)
        } catch (tf) {
          console.error(`${UE} a startup listener threw`, tf)
        }
      }
    }

    function Ra(ff) {
      Ya = !0, ff.isStopped || ja("texturesIn")
    }
    let Pa = 1,
      ya = -1 / 0;
    const ma = 1 << 25;
    let ha = -1 / 0,
      va = -1 / 0,
      Na = !1,
      Ga = null,
      Za = !1,
      xa = !1,
      ia = 0,
      Ma = 0,
      Wa = null,
      qa = !1;
    const ga = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let pa = 0,
      Fa = 0,
      Ha = null,
      fd = null,
      td = null,
      Id = null;
    const bd = new WeakMap;
    let ed = null,
      Ld = null,
      nd = !1,
      Ed = null,
      dd = null,
      cd = null,
      sd = null,
      Dd = null,
      zd = null,
      ud = 0;
    const Xd = new Set;
    let od = 0,
      Cd = 0,
      wd = 0,
      Ud = null,
      Jd = null,
      rd = null,
      Td = null,
      Od = -1 / 0,
      kd = -1 / 0,
      Kd = null;
    const ld = new Set;
    let Bd = !1,
      Qd = null;
    const Yd = new Map,
      Ad = new Set;
    let Sd = !1,
      Vd = null;
    const jd = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Rd = null,
      Pd = !1,
      yd = ff => (ff[0] !== Pn.e.Board && ff[0] !== Pn.e.Leaderboard || (Pd = !0), [0, 0]),
      md = () => {},
      hd = () => {},
      vd = null,
      Nd = null;
    const Gd = new class {
      constructor(ff) {
        this.reached = ff, this.next = 1
      }
      observe(ff) {
        if (!(ff < this.next)) {
          for (; this.next <= ff;) this.next *= 2;
          this.reached(ff)
        }
      }
    }((ff => {
      console.warn(`${UE} chunk cancels from the server this session: ${ff}`)
    }));
    let Zd = 1,
      xd = null,
      Md = null,
      Wd = null,
      qd = null,
      gd = null,
      pd = null,
      Fd = null,
      Hd = null,
      fc = null,
      tc = !1,
      Ic = !1,
      bc = 0;
    const ec = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(ff, tf) {
        let {
          activated: If,
          joining: bf,
          joined: ef
        } = tf;
        if (null !== If && If !== this.join && (this.join = If, this.marked = 0), null === this.join || (null === bf ? !ef : bf !== this.join)) return 0;
        const Lf = ff & te & ~this.marked;
        return this.marked |= Lf, Lf
      }
    };
    let Lc = null,
      nc = !1,
      Ec = null,
      ac = null;
    const dc = new Hb.c(new ub.d),
      cc = new fe.b(new ub.d, {
        request: ff => requestAnimationFrame(ff),
        cancel: ff => {
          cancelAnimationFrame(ff)
        }
      }, (() => {
        Dc && (document.removeEventListener("visibilitychange", jD), window.removeEventListener("pagehide", RD))
      }));
    let sc = !1,
      Dc = !1,
      zc = "",
      uc = null;
    const Xc = new class {
      constructor(ff) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ff
      }
      get watching() {
        return null !== this.game
      }
      joined(ff) {
        this.firstSeen ? ff !== this.game && (this.game = null) : null !== ff && (this.firstSeen = !0, this.game = ff)
      }
      frame(ff, tf) {
        const If = this.game;
        return null === If ? null : ff === If ? (this.game = null, null) : function(ff) {
          const tf = pI._.PlayerBound | pI.$.PlayerChunk;
          return (ff & tf) === tf
        }(tf) ? (this.game = null, If) : null
      }
    }(Ie.i);
    let oc = null,
      Cc = !1;
    const wc = new class {
      constructor(ff) {
        this.Os = ff, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ff, tf, If) {
        (0, TI.d)(ff) && (this.lossPending = !1);
        const bf = If - this.lastFrameMs;
        this.lastFrameMs = If, this.lossPending && tf && (0, TI.k)(ff) ? (null === this.undrawnSinceMs || bf > 1e3) && (this.undrawnSinceMs = If) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && If - this.undrawnSinceMs >= 2e3)
      }
      hold(ff) {
        this.held = ff, this.show(ff || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ff) {
        ff !== this.shown && (this.shown = ff, this.Os(ff))
      }
    }((ff => {
      af.f.Os(Xf.l, ff)
    }));
    let Uc = !1;
    const Jc = new class {
        constructor(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI.f;
          this.Os = ff, this.hidden = tf, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ff) {
          this.end(), this.countdown = new RI.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ff()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ff;
          null === (ff = this.countdown) || void 0 === ff || ff.stop(), this.countdown = null, this.show(null)
        }
        show(ff) {
          ff !== this.stuck && (this.stuck = ff, this.Os(ff))
        }
      }((ff => {
        af.f.Os(Xf.e, ff)
      })),
      rc = new class {
        constructor(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Vs = ff, this.now = tf, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ff, tf) {
          this.watched.has(ff) || (this.watched.add(ff), ff.addEventListener("webglcontextlost", (() => {
            tf() && this.contextLost()
          })), ff.addEventListener("webglcontextrestored", (() => {
            tf() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ff, tf) {
          (0, TI.k)(ff) && tf && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ff) {
          const tf = this.lastRestore;
          return null !== tf && ff - tf.atMs < 3e4 ? tf : null
        }
        contextRestored() {
          const ff = this.take();
          if (null === ff) this.lastRestore = null;
          else {
            var tf, If;
            const bf = this.unheldRestore(ff.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (tf = null === bf || void 0 === bf ? void 0 : bf.firstLostAtMs) && void 0 !== tf ? tf : ff.lostAtMs,
              asked: null !== (If = null === bf || void 0 === bf ? void 0 : bf.asked) && void 0 !== If && If || ff.asked
            };
            const ef = ff.asked ? "restore_context" : "natural";
            this.Vs(`webgl_restored_${ef}_${ff.delay}`, `WebGL2 context restored (${ef}, wasm)`)
          }
        }
        gaveUp() {
          const ff = this.take();
          if (null !== ff) {
            var tf;
            const If = this.unheldRestore(ff.lostAtMs),
              bf = null === If ? ff.delay : (0, OI.k)(this.now() - If.firstLostAtMs),
              ef = ff.asked || null !== (tf = null === If || void 0 === If ? void 0 : If.asked) && void 0 !== tf && tf ? "restore_tried" : "restore_untried";
            this.Vs(`webgl_rejoin_${ef}_${bf}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ff = this.lostAtMs;
          return null === ff ? null : (this.lostAtMs = null, {
            lostAtMs: ff,
            delay: (0, OI.k)(this.now() - ff),
            asked: this.asked
          })
        }
      }(Pb.reportRenderRecovery),
      Tc = new class {
        constructor(ff) {
          var tf, If, bf, ef;
          this.deps = ff, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (tf = ff.storage) && void 0 !== tf ? tf : xf.m, this.now = null !== (If = ff.now) && void 0 !== If ? If : performance.now.bind(performance), this.wallNow = null !== (bf = ff.wallNow) && void 0 !== bf ? bf : Date.now, this.setTimer = null !== (ef = ff.setTimer) && void 0 !== ef ? ef : (ff, tf) => {
            setTimeout(ff, tf)
          }
        }
        watch(ff, tf) {
          this.watched.has(ff) || (this.watched.add(ff), ff.addEventListener("webglcontextlost", (() => {
            tf() && this.lost()
          })), ff.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ff = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ff, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ff, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ff = this.now(),
            tf = ++this.generation;
          this.setTimer((() => {
            tf === this.generation && this.end("restored", ff)
          }), 3e4)
        }
        reload(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (tf ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ff();
          this.heldReload = ff, this.deps.hold(!0);
          const If = ++this.generation,
            bf = () => this.lastLostAtMs + wI.e + 5e3,
            ef = () => {
              this.setTimer(Lf, Math.max(0, Math.min(5e3, bf() - this.now())))
            },
            Lf = () => {
              If === this.generation && (this.deps.probe() ? this.release("cleared_reload", ff) : this.now() >= bf() ? this.release("gave_up", ff) : ef())
            };
          ef()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const tf = (0, KI.h)(this.storage);
          null !== tf && this.writeMarker(ff ? {
            lostAt: tf.lostAt
          } : {
            ...tf,
            leftAt: this.wallNow()
          })
        }
        release(ff, tf) {
          this.end(ff), tf()
        }
        end(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const If = this.firstLostAtMs;
          if (this.clear(), null !== If) {
            const {
              code: bf,
              message: ef
            } = (0, KI.l)(ff, tf - If);
            this.deps.Vs(bf, ef)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(KI.d)
        }
        writeMarker(ff) {
          this.storage.setItem(KI.d, ff)
        }
      }({
        Vs: Pb.reportRenderRecovery,
        probe: () => lI("rust_webgl1" === (0, un.S)()),
        hold: ff => {
          wc.hold(ff)
        }
      });
    let Oc = !1,
      kc = !0,
      Kc = null,
      lc = null,
      Bc = 0,
      Qc = !1,
      Yc = !1,
      Ac = null,
      Sc = null,
      Vc = null,
      jc = !1,
      Rc = null,
      Pc = 0;

    function yc() {
      if (null === xd) return null;
      const {
        canvas: ff,
        element: tf,
        backend: If
      } = xd, bf = {
        canvas: tf,
        renderer: NI.e[If]
      };
      return ff === tf ? bf : {
        ...bf,
        contextEvents: ff,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ff
      }
    }

    function mc() {
      return ME ??= Promise.all([If.e(190), If.e(104), If.e(119), If.e(253), If.e(272), If.e(125), If.e(174), If.e(251), If.e(107), If.e(56), If.e(173), If.e(275), If.e(82)]).then((() => If(53216))).then((ff => (iE = ff, Object.assign(globalThis, {
        bloxdPreviewPage: ff.pagePreviews()
      }), ff)), (ff => {
        throw ME = null, ff
      })), ME
    }

    function hc() {
      return xE ??= If.e(80).then((() => If(54207))).catch((ff => {
        throw xE = null, new ft.d(ff)
      })), xE
    }
    class vc {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ff) {
        return null !== this.host ? ff(this.host) : mc().then((tf => (this.host ??= new tf.WasmPreviewHost(tf.pagePreviews()), ff(this.host))))
      }
      openMob(ff) {
        return this.open((tf => tf.openMob(ff)))
      }
      openPet(ff) {
        return this.open((tf => tf.openPet(ff)))
      }
      openMobLineup(ff) {
        return this.open((tf => tf.openMobLineup(ff)))
      }
      openCharacter(ff, tf) {
        return this.open((If => If.openCharacter(ff, tf)))
      }
    }

    function Nc() {
      ZE || (ZE = !0, bn.d.setHost(new vc), (0, vb.m)(), HL.d.setFollower(eD), Object.assign(globalThis, {
        bloxdPreviews: bn.d
      }))
    }

    function Gc() {
      mc().then((ff => {
        ff.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Zc() {
      let ff = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (GE) return;
      GE = !0, Oc = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), kc = !Oc, console.info(`${UE} starting`), Oc && !(0, Xb.d)(window.location.pathname) || SD(), NE || (NE = !0, (0, Xf._)(new mI(us, Os, yc)), (0, zf.p)(new hI), (0, Xf.W)(new vI((() => performance.now() - ya))), (0, Xf.Q)()), Oc && af.f.subscribe("appManagerUpdated|gameState", zs), Nc(), (0, Pb.setCrashScreen)(FD), (0, NL.l)(), (0, uI.j)();
      let tf = null;
      try {
        tf = XE("tbgc8imnc6", (() => {
          var ff, tf;
          return null !== (ff = null === (tf = aa) || void 0 === tf ? void 0 : tf.ws) && void 0 !== ff ? ff : null
        }), ff, "idtofkhqrp")
      } catch (bf) {
        console.error(`${UE} probes`, bf)
      }
      const If = function() {
        const ff = (0, JL.m)(),
          tf = (0, JL.j)();
        let If = !1;
        return bf => {
          ff && !If && (If = !0, (0, Pb.reportStaleBuildReload)(ff, tf, bf))
        }
      }();
      nD(), Oc || function() {
        const ff = function(ff) {
          var tf;
          const If = new URLSearchParams(ff),
            bf = If.get("game");
          return bf ? {
            game: bf,
            lobby: null !== (tf = If.get("lobby")) && void 0 !== tf ? tf : null
          } : null
        }(window.location.search);
        if (ff) return (0, Gt.l)(ff.game) && nD().request(), void Wc(ff.game, ff.lobby);
        const tf = new URLSearchParams(window.location.search).get("ws");
        if (!tf) return;
        ea.then((ff => {
          ff && async function(ff, tf) {
            try {
              await (0, ft.m)(ff), Ed = Qs(new WebSocket(tf)), null !== Ed && fn.e.setGame(null), ic()
            } catch (bf) {
              console.error(`${UE} ?ws=${tf} did not attach`, bf)
            }
          }(ff, tf)
        }))
      }(), Ac = tf, xc(tf, If)
    }

    function xc(ff, tf) {
      (async function(ff) {
        var tf, bf, ef, Lf, nf, Ef;
        Pc > 0 && (Yf = Pc, Af = performance.now(), Of = null, kf = null, lf = "previews", Bf = null, Qf = !1, (0, Pb.setCrashCoreRecycles)(Pc));
        if ("undefined" === typeof WebAssembly) return is("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const df = (0, un.mb)();
        let sf = await (0, un.ab)();
        if (Ws(sf) && function() {
            const ff = Date.now();
            return !(0, tI.v)((0, tI.w)(), qs, ff, tI.d) && (0, tI.r)(qs, ff, tI.d)
          }()) {
          const ff = gs(sf, df),
            tf = await async function(ff) {
              let {
                decline: tf,
                detail: If,
                details: bf
              } = ff;
              console.warn(`${UE} ${If}: waiting for a WebGL context`);
              const ef = performance.now(),
                Lf = await Un({
                  sleep: (ff, tf) => (0, sI.c)(ff, tf).catch((() => {})),
                  repick: async () => {
                    const ff = await (0, un.qb)();
                    return Ws(ff) ? null : {
                      wz: ff
                    }
                  },
                  showScreen: ff => {
                    const If = (0, Rt.j)("blockedAfterLoss" === tf ? "graphicsLost" : "noContext");
                    return ht({
                      ...If,
                      cancel: Oc ? If.cancel : null
                    }, ff)
                  }
                }),
                nf = String(Math.round(performance.now() - ef));
              if (null === Lf.picked) {
                const ff = Lf.gaveUp ? "waited" : "left";
                return (0, Pb.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Lf.tries,
                  detail: `${If}; ${ff}`,
                  details: {
                    ...bf,
                    waitedMs: nf
                  }
                }), Lf.gaveUp ? {
                  gaveUp: !0
                } : ((0, Tt.c)("/"), null)
              }
              const {
                wz: Ef
              } = Lf.picked;
              if (!(0, cb.z)(Ef)) {
                var af;
                const ff = null !== (af = null === Ef || void 0 === Ef ? void 0 : Ef.backend) && void 0 !== af ? af : "none";
                (0, Pb.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Lf.tries,
                  detail: If,
                  details: {
                    ...bf,
                    backend: ff,
                    waitedMs: nf
                  }
                }), null !== Ef && (0, un.ib)(Ef.backend)
              }
              return Lf.picked
            }(ff);
          if (null === tf) return null;
          if ("gaveUp" in tf) return (0, Pb.setCrashBackend)("unsupported"), is("browser", ff.decline, ff.detail, {
            ...ff.details,
            afterWait: "true"
          }), null;
          sf = tf.wz
        }
        const zf = await async function(ff, tf) {
          const If = (0, cb.z)(ff) ? gs(ff, tf) : null;
          if (null === If || void 0 === If || !If.retries) return ff;
          console.warn(`${UE} ${If.detail}: picking again in ${Ms} ms`), await new Promise((ff => {
            setTimeout(ff, Ms)
          }));
          const bf = await (0, un.qb)();
          if (!(0, cb.z)(bf)) {
            var ef;
            (0, Pb.reportNoBackendRetry)("reprobed", If.decline, If.detail, {
              ...If.details,
              backend: null !== (ef = null === bf || void 0 === bf ? void 0 : bf.backend) && void 0 !== ef ? ef : "none"
            }), null !== bf && (0, un.ib)(bf.backend)
          }
          return bf
        }(sf, df);
        if ((0, Pb.setCrashBackend)((0, cb.z)(zf) ? "unsupported" : null !== (tf = null === zf || void 0 === zf ? void 0 : zf.backend) && void 0 !== tf ? tf : "none"), (0, cb.z)(zf)) return function(ff) {
          let {
            decline: tf,
            detail: If,
            details: bf,
            retries: ef
          } = ff;
          if (ef && (0, fI.l)()) return (0, Pb.reportNoBackendRetry)("reload", tf, If, bf), void Hs(`${If}, again after ${Ms} ms`);
          is("browser", tf, If, ef ? {
            ...bf,
            afterReload: String(fI.s)
          } : bf)
        }(gs(zf, df)), null;
        if ((0, Oe.n)("render")) try {
          const {
            startRenderDebug: ff
          } = await Promise.all([If.e(104), If.e(64)]).then((() => If(6797)));
          ff(zf)
        } catch (vt) {
          console.warn("The render debug topic didn't load", vt)
        }
        if ((0, Oe.n)("renderlite")) try {
          const {
            startRenderLite: ff
          } = await Promise.all([If.e(308), If.e(65)]).then((() => If(54215)));
          qd = ff(zf)
        } catch (vt) {
          console.warn("The renderlite debug topic didn't load", vt)
        }
        if ((0, Oe.n)("stall")) try {
          const {
            startStallDebug: ff
          } = await If.e(74).then((() => If(54221)));
          gd = ff()
        } catch (vt) {
          console.warn("The stall debug topic didn't load", vt)
        }
        if ((0, Oe.n)("spawn")) try {
          const {
            SpawnDebug: ff
          } = await If.e(73).then((() => If(54227)));
          pd = new ff({
            position: ff => {
              const tf = (0, ft.i)();
              return !(null === tf || void 0 === tf || !tf.isCoreRunning) && tf.api.readPosition(tf.api.localId, ff)
            },
            chunkLoaded: (ff, tf, If) => {
              var bf, ef;
              return null !== (bf = null === (ef = (0, ft.i)()) || void 0 === ef ? void 0 : ef.chunks.isLoaded(ff, tf, If)) && void 0 !== bf && bf
            }
          })
        } catch (vt) {
          console.warn("The spawn debug topic didn't load", vt)
        }
        if ((0, Oe.n)("playercount")) try {
          const {
            startPlayerCountDebug: ff
          } = await Promise.all([If.e(309), If.e(62)]).then((() => If(54236)));
          ff()
        } catch (vt) {
          console.warn("The playercount debug topic didn't load", vt)
        }
        if ((0, Oe.n)("renderprobe")) try {
          const {
            startRenderProbe: ff
          } = await If.e(66).then((() => If(54242)));
          ff(zf)
        } catch (vt) {
          console.warn("The renderprobe debug topic didn't load", vt)
        }
        if ("webgl" === (null === zf || void 0 === zf ? void 0 : zf.backend) && Oc && "address" !== fI.n.reason) {
          const ff = (0, CL.e)(zf);
          null !== ff && (0, II.h)(ff)
        }
        const uf = null !== (bf = null === zf || void 0 === zf ? void 0 : zf.backend) && void 0 !== bf ? bf : null;
        jd.adapter = null !== (ef = null === zf || void 0 === zf ? void 0 : zf.adapter) && void 0 !== ef ? ef : null, jd.boundAtMs = null, jd.indirectHangs = null, jd.restoresSkipped = null;
        const of = !(0, cb.yb)();
        null === zf || (0, cb.K)(zf.reason) || console.info(`${UE} drawing with ${zf.backend}: ${zf.reason}`);
        const Cf = (0, un.Q)();
        Vf("previews"), La(!0), (0, ft.w)((ff => {
          try {
            null !== uf && (vd = ff.startSkyFeed, ID(), function(ff) {
              var tf, If;
              yd = ff.rasterText, cd = ff.setTextLocalPlayer, ff.setTextLocalPlayer(null !== (tf = null === (If = dd) || void 0 === If ? void 0 : If.info.playerDbId) && void 0 !== tf ? tf : null), md = ff.drainTextRerasters, hd = ff.loadTextIcons, ff.warmText((() => tc)), ff.textChanged(Pd), tc && setTimeout(hd, 0)
            }(ff), Nd = ff.startShellAnalytics, DD())
          } finally {
            Yc || (Fd = ff.followMenuPrefs({
              setSoundPrefs: Ks,
              setEnvPrefs: ls,
              setUiPrefs: ks,
              setLookPrefs: Bs
            }), Hd = ff.watchTouchWalkKeys(ft.i))
          }
        })), (0, ft.p)(FE).catch((ff => {
          console.warn(`${UE} the game code did not load: a join asks again`, ff)
        }));
        const wf = (0, un.t)(zf);
        let Uf, Jf;
        wf.catch((() => {}));
        const rf = (0, qb.e)();
        "loading" === (0, xt.t)() && (Rf(), Vf("load"));
        try {
          const ff = null === uf ? null : await (await mc()).pagePreviews().beginSession();
          Uf = function(ff) {
              const tf = null !== ff && void 0 !== ff ? ff : document.createElement("canvas");
              tf.id = "wasm-game-canvas", (0, Bn.i)();
              const If = (0, yI.c)(),
                bf = (0, yI.g)(If);
              tf.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Kn.g)(tf, bf), (0, yI.b)(tf, If), tf.width = bf.bufferWidth, tf.height = bf.bufferHeight;
              const ef = document.createElement("div");
              return ef.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", ef.append(tf), Xs(ef, kc), Kc = ef, document.body.append(ef), tf
            }(ff), Jf = je(Uf, rf, "webgl" === uf, null === ff && null === (0, un.Y)()), lc = {
              surface: Jf,
              backend: uf
            }, rc.watch(Jf, iD), Tc.watch(Jf, iD),
            function(ff) {
              if (Iz.has(ff)) return;
              Iz.add(ff), ff.addEventListener("webglcontextlost", (() => {
                var tf, If;
                if ((null === (tf = lc) || void 0 === tf ? void 0 : tf.surface) !== ff) return;
                const bf = null !== Id && vD(),
                  ef = null === (If = window.bloxdRenderDebug) || void 0 === If ? void 0 : If.vaos;
                setTimeout((() => {
                  var ff, tf, If, Lf, nf;
                  null === (ff = qd) || void 0 === ff || ff.glContextLost(bf, ef, null !== (tf = null !== (If = !1 === (null === (Lf = WE) || void 0 === Lf ? void 0 : Lf.isStopped) ? WE.addDistanceInUse() : null) && void 0 !== If ? If : null === (nf = tz()) || void 0 === nf ? void 0 : nf.horizontal) && void 0 !== tf ? tf : null)
                }), 0)
              }))
            }(Jf)
        } catch (Nt) {
          return mf("fetch"), await Cz({
            site: kE,
            error: Nt
          }, (() => {
            (0, Pb.showUnsupported)((0, Rt.r)("fetch"), Mn.h.fetch, `the previews did not load: ${String(Nt)}`)
          })), null
        }
        let Tf;
        Rf(), Vf("loading" === (0, xt.t)() ? "load" : "build");
        try {
          Tf = await wf
        } catch (Nt) {
          return mf("fetch"), await Cz({
            site: kE,
            error: Nt
          }, (() => {
            (0, Pb.showUnsupported)((0, Rt.r)("fetch"), Mn.h.fetch, `the ${null!==uf&&void 0!==uf?uf:"client"} build did not load: ${String(Nt)}`)
          })), null
        }
        const Kf = (0, un.n)(),
          Sf = !Kf && !0 !== xf.m.getItem(JE),
          Pf = !Kf && "loading" === (0, xt.t)();
        Vf("load"), await (0, Xn.c)(Tf, {
          reloadFailedDownload: Sf
        }), Pf && !(0, xt.K)() && await (0, Xn.c)(Tf, {
          reloadFailedDownload: Sf
        });
        let yf = !1,
          hf = !1;
        const vf = (0, xt.n)();
        if (!(0, xt.K)() && ("compile" === vf || "instantiate" === vf) && (0, xt.G)()) {
          const ff = (0, xt.i)();
          console.warn(`${UE} the wasm client did not ${vf} here (${ff}): loading it again`);
          const tf = await async function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cn,
              If = !1,
              bf = 0;
            for (const ef of tf) {
              if (!ff.retryable()) break;
              if (ff.outOfMemory() && (If = !0, "spent" === ff.stepDownMemory())) return {
                recovered: !1,
                tries: bf,
                outOfMemory: If,
                spent: !0
              };
              if (await ff.sleep(ef), bf++, await ff.retry()) return {
                recovered: !0,
                tries: bf,
                outOfMemory: If,
                spent: !1
              }
            }
            return If ||= ff.outOfMemory(), {
              recovered: !1,
              tries: bf,
              outOfMemory: If,
              spent: !1
            }
          }({
            sleep: ff => (0, sI.c)(ff),
            outOfMemory: () => (0, HI.d)((0, xt.k)()),
            retryable: xt.G,
            stepDownMemory: () => "instantiate" !== (0, xt.n)() || !fD() || (0, Sb.w)() ? "none" : "halve" === (0, Sb.s)() ? "halved" : "spent",
            retry: Xn.e
          });
          yf = tf.outOfMemory, hf = tf.spent;
          const {
            tries: If,
            recovered: bf
          } = tf, ef = bf ? ff : (0, xt.i)();
          (0, Pb.reportLoadRecovery)({
            step: "load",
            stage: vf,
            oom: yf,
            outcome: bf ? "recovered" : "gaveUp",
            tries: If,
            detail: ef
          })
        }
        Of ??= performance.now();
        const Nf = HE;
        if (!(0, xt.K)()) {
          (0, xt.I)() && "compile" !== vf && "instantiate" !== vf && xf.m.setItem(JE, !0);
          const ff = (0, xt.n)();
          if (mf("instantiate" === ff || null === ff ? `instantiate_${jf((0,xt.k)())}` : ff), "call" === ff) pD({
            site: zb.B,
            error: (0, xt.k)(),
            header: null
          }, Nf);
          else {
            const tf = null !== ff && void 0 !== ff ? ff : "instantiate",
              If = () => {
                (0, Pb.showUnsupported)((0, Rt.r)(tf), Mn.h[tf], (0, xt.i)())
              },
              bf = "compile" === vf || "instantiate" === vf ? vf : ff;
            if ("compile" === bf || "instantiate" === bf) {
              const ff = yf || (0, HI.d)((0, xt.k)());
              if (Oc && (ff && fD() ? !hf && "spent" !== (0, Sb.s)(Date.now(), !0) : (0, fI.l)())) {
                const tf = (0, xt.i)();
                return (0, Pb.reportLoadReload)((0, Rt.r)(bf), Mn.h[bf], tf), Hs(`the wasm client ${ff?"ran out of memory to":"did not"} ${bf} here (${tf})`), null
              }(0, Pb.showUnsupported)(ff ? "memory" : (0, Rt.r)(bf), Mn.h[bf], (0, xt.i)())
            } else if ("fetch" === tf) {
              const ff = [Tf.url().href, Ft.h.url().href];
              await Cz({
                site: kE,
                error: (0, xt.i)(),
                urls: ff
              }, (() => {
                If()
              }))
            } else If()
          }
          return null
        }
        0 === Pc && (0, Mt.M)(Tf.url()) && (0, Pb.reportUnstreamedCoreLoad)();
        const Zf = (0, xt.x)();
        let Mf, Wf = Nf;
        Vf("core");
        try {
          Wf = {
            ...Nf,
            wasm: Zf.RD()
          };
          const {
            pD: ff
          } = Tf.bindings, tf = ff.JG();
          if (tf !== gI.F) return mf("core_other"), pD({
            site: zb.e,
            error: `core ABI ${tf}, page ABI ${gI.F}`,
            header: null
          }, Wf), null;
          const [If, bf] = (0, gI.je)();
          Mf = new ff(If, bf), Sc = Mf
        } catch (Nt) {
          return mf(`core_${jf(Nt)}`), pD({
            site: zb.e,
            error: Nt,
            header: null
          }, Wf), null
        }
        mf("ok"), HE = Wf, fa = Tf.bindings;
        const qf = new zb.j(Mf, xt.o, {
          onCrash: ff => {
            var tf;
            null === (tf = qd) || void 0 === tf || tf.crashed(ff),
              function(ff, tf, If, bf) {
                if ("webgpu" !== tf || (0, un.f)()) return !1;
                const ef = function(ff) {
                  if (ff.site === zb.i && (0, cb.C)(ff.error)) return "frames_refused";
                  return ff.site === rE && (0, cb.D)(ff.error) ? "start_failed" : null
                }(ff);
                if (null === ef) return !1;
                if (null !== (0, cb.tb)(ef, bf, (0, Db.c)(ff.error))) return (0, Pb.countRenderLost)(ef, ff.error, jd), !1;
                return wI.C.reloaded(null, !1), (0, Pb.reportRenderReload)("webgpu", "start_failed" === ef ? 0 : 1, If, {
                  cause: ef,
                  error: ff.error,
                  context: jd,
                  session: bz(null)
                }), UD(), !0
              }(ff, uf, Wf, of) || pD(ff, Wf)
          },
          onNetEvent: oD,
          onReconnectGrace: Gs,
          onJoinPreloadEnded: Ns,
          onCoreErrors: (ff, tf) => {
            var If, bf;
            ff.some((ff => {
              let {
                code: tf
              } = ff;
              return tf === gI.Q.RenderDeviceLost
            })) && ((0, un.I)(), (0, UI.g)(), wc.deviceLost(), "webgpu" === uf && ((0, Db.d)(Rd), wI.C.lost())), null === (If = qd) || void 0 === If || If.coreErrors(ff);
            const ef = () => {
              (0, Pb.reportCoreErrors)(ff, tf, Wf, ((ff, tf) => {
                var If;
                return ff === gI.Q.EnvUnknownSky ? (0, Pb.unknownSkyWords)(bI.d.get("skyBox")) : ff === gI.Q.RenderDeviceLost ? (0, Pb.deviceLossWords)(tf, jd.boundAtMs) : null === (If = Rd) || void 0 === If ? void 0 : If.rG(ff, tf)
              }))
            };
            ff.some((ff => {
              let {
                code: tf
              } = ff;
              return tf === gI.Q.EnvUnknownSky
            })) ? queueMicrotask(ef) : ef(), null === (bf = Aa) || void 0 === bf || bf.coreErrors(ff)
          },
          onRenderReload: (ff, tf, If) => {
            ! function(ff, tf, If, bf, ef, Lf) {
              var nf;
              if ((0, un.f)()) return;
              const Ef = tf === gI.Uc.WEBGPU,
                af = bf === gI.Uc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                df = bf === gI.Uc.RESTORE_LOST,
                sf = Ef && (0, wI.o)(jd.adapter, If, "lost" === af, df),
                zf = (0, Db.i)(Rd);
              null === (nf = qd) || void 0 === nf || nf.reload(Ef, If, af, null === zf || void 0 === zf ? void 0 : zf.message);
              const uf = Ef ? (0, cb.tb)(af, ef, zf) : null;
              if (null !== uf) {
                (0, Pb.countRenderLost)(af, zf, jd);
                const tf = void 0 === zf ? "" : ` (${zf.message})`;
                return void ff.crash(Pb.RENDER_RELOAD_SITE, new Error(`${(0,Pb.renderReloadMessage)("webgpu",af,If)} and ${uf}${tf}`))
              }
              const Xf = Ef ? "webgpu" : "webgl1" === Lf ? "webgl1" : "webgl";
              "lost" === af && (0, un.I)();
              if (!Ef) {
                if (rc.gaveUp(), !(0, fI.l)()) {
                  (0, Pb.countRenderLost)(af, zf, jd);
                  const tf = void 0 === zf ? "" : ` (${zf.message})`;
                  return void ff.crash(Pb.RENDER_RELOAD_SITE, new Pb.GraphicsLostError(`${(0,Pb.renderReloadMessage)(Xf,af,If)} and ${fI.e}${tf}`))
                }
                console.warn(`${UE} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Pb.reportRenderReload)(Xf, If, HE, {
                from: "game",
                cause: af,
                restoreLost: df,
                adapterRemembered: sf,
                error: zf,
                context: jd,
                session: bz(ff.sunShadowsHeld())
              }), (0, un.z)();
              const of = (0, Df.i)();
              let Cf = !1;
              const wf = () => {
                Cf || (Cf = !0, Ef && "lost" !== af ? UD() : Tc.reload(UD, Ef))
              };
              let Uf = null;
              const Jf = (0, Df.A)((() => {
                null !== Uf && clearTimeout(Uf), of ? setTimeout(wf, wD) : wf()
              }));
              !Cf && of && (Uf = setTimeout((() => {
                Jf(), wf()
              }), CD))
            }(qf, ff, tf, If, of, uf)
          },
          onEnvEvent: ff => {
            var tf;
            ff.kind === gI.ab.SkyImages ? null === (tf = Ka) || void 0 === tf || tf.onEvent(ff.payload) : ff.kind === gI.ab.EnvLighting && (la = 1 === ff.payload[0])
          },
          onImages: ff => {
            var tf;
            null === (tf = Ba) || void 0 === tf || tf.onEvent(ff)
          },
          onModelRequest: ff => {
            var tf;
            null === (tf = Ta) || void 0 === tf || tf.request(ff)
          },
          onModelTaken: (ff, tf) => {
            var If;
            null === (If = Ta) || void 0 === If || If.taken(ff, tf)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ff, tf) {
                const If = pE;
                if (null === If || ff.isStopped) return;
                If.restore((ff => {
                  (0, Pb.reportTerrainTextureFailure)(ff, tf)
                })).then((tf => {
                  !1 !== tf || ff.isStopped ? !0 === tf && console.info(`${UE} terrain textures handed over again after the renderer lost them`) : console.warn(`${UE} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(qf, Wf)
            }))
          },
          onKeepAlive: ff => {
            const tf = null === Id ? void 0 : bd.get(Id);
            void 0 !== tf && KL(tf, ff)
          },
          onSends: () => {
            ! function(ff) {
              const tf = performance.now();
              if (ff.forEachNetOut(ZD), hD(ff), (0, zb.U)(ff, {
                  worldgen: ca,
                  mesh: ua
                }), null !== Md) try {
                Md.sendsWent(ff, tf, performance.now())
              } catch (Nt) {
                XD(Nt)
              }
            }(qf)
          }
        }, "webgpu" === uf);
        if (WE = qf, null === (Lf = PI.wasmNetReady) || void 0 === Lf || Lf.call(PI, (() => qf.isStopped ? 0 : qf.netKeptFrames)), null !== ff) {
          qf.setAntiCheatProbes(sE(xt.o, ff.checks)), ff.watchHeld(zE.CoreFrame, (() => qf.frame)), ff.watchHeld(zE.GlueFrame, (() => Mf.frame));
          const tf = function(ff, tf) {
            const If = new DE(tf);
            let bf = !1;
            If.tD(ff.tD());
            const ef = (0, OL.eb)((() => {
              If.tD(ff.tD())
            }), uE);
            let Lf = 6 * (0, OL.T)() | 0;
            const nf = () => {
              ++Lf < 6 || (Lf = 0, ff.checks.stackCheck() && (bf = !0))
            };
            (0, eE.k)(nf);
            const Ef = () => {
              const tf = ff.checkPadCall();
              0 !== tf && If.setFlags(tf)
            };
            return (0, bE.i)(Ef), {
              onSend: nf,
              beforeFrame: () => {
                bf && If.originStackHit() && (bf = !1)
              },
              onEvent: tf => {
                const bf = ff.checkEvent(tf);
                If.value(gI.j.ProbeUsedProp, ff.usedProp()), 0 !== bf && If.setFlags(bf)
              },
              stop: () => {
                (0, OL.gb)(ef), (0, eE.i)(nf), (0, bE.g)(Ef)
              }
            }
          }(ff, ((ff, tf, If) => {
            let bf = !1;
            return dz(qf, (() => {
              bf = qf.rings.input.writeRecord(gI.ub.AntiCheat, ff, tf, If, 0)
            })), bf
          }));
          qf.isStopped ? tf.stop() : Ja = tf
        }
        hE = (ff, tf, If) => qf.rings.cmd.writeCmd(ff, tf, If), vE = ff => qf.rings.cmd.growForCmd(ff), qa = !1, ID(), (0, ft.A)(qf, {
          core: Mf,
          memory: xt.o,
          staleOr: (ff, tf, If, bf) => Cz({
            site: ff,
            error: tf
          }, If, bf),
          reportReplayFault: (ff, tf) => {
            (0, Pb.reportReplayFault)(ff, tf, HE)
          },
          reportCameraFault: ff => {
            (0, Pb.reportCameraDirectorFault)(ff, HE)
          },
          audio: FE,
          options: bI.d,
          onNetEvent: oD,
          sessionInfo: ff => {
            var tf;
            return (null === (tf = dd) || void 0 === tf ? void 0 : tf.conn) === ff ? dd.info : null
          },
          onEventOverflow: ss,
          replayShaderPack: ff => {
            var tf;
            null === (tf = Aa) || void 0 === tf || tf.replay(ff)
          },
          hasPackModel: ff => {
            var tf, If;
            return null !== (null !== (tf = null === (If = bD()) || void 0 === If ? void 0 : If.modelUrl(ff)) && void 0 !== tf ? tf : null)
          },
          connectionSuspended: () => {
            var ff, tf;
            return null !== (ff = null === (tf = Dd) || void 0 === tf ? void 0 : tf.resume.isResuming()) && void 0 !== ff && ff
          },
          beforeWrite: () => (!Za && qf.rings.net.cursor > 0 && TD(qf, !1, "all"), !qf.isStopped),
          beforeOp: () => (!Za && qf.netWrittenSinceFrame > 0 && TD(qf, !1, "budget"), !qf.isStopped)
        }), (0, Hf.A)({
          lockPointer: () => {
            if (!Ne(Uf)) return !1;
            try {
              Promise.resolve(Uf.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, jt.c)()
          },
          leaveGame: () => {
            cs()
          },
          canvas: () => Uf
        }), ra = (0, Hf.t)((() => {
          var ff;
          const tf = (0, ft.i)();
          null === (ff = (0, ft.u)()) || void 0 === ff || ff.followCursorAim(!0 === (null === tf || void 0 === tf ? void 0 : tf.isSessionLive) ? tf : null)
        })), Ha && qf.setUiPrefs(Ha);
        fd && qf.setEnvPrefs(fd);
        td && qf.setLookPrefs(td);
        const gf = Tn ? On(Tn.preventMovement) : null;
        gf && Ts(gf);
        const pf = (0, Sb.k)(),
          Ff = (0, Sb.f)(qf, pf);
        wa = pf.basis, (0, gb.f)((0, Nb.d)(null === Ff ? null : (0, Ab.m)(Ff), (0, Nb.l)())), Ca = Ff;
        const tt = qt();
        let It = 1 / 0,
          bt = !0,
          et = pf.shedFootprintBytes;
        const Lt = new vL.d(tt, (() => Mf.Uz()), (ff => {
          qf.crash(zb.s, ff)
        }));
        Xa = Lt, oa = Lt, (0, Zb.j)(nz), null !== Ff && Lt.setCeiling(Math.min((0, vL.k)(Ff), It, (0, Sb.o)()));
        if (bt) {
          Lt.setShed((ff => {
            const tf = qf.shedMemory("joinReserve" !== ff && "gcPressure" !== ff);
            return null !== tf && (null === Ca || tf < Ca) && (Ca = tf, (0, gb.f)((0, Nb.d)((0, Ab.m)(tf), (0, Nb.l)()))), tf
          }), ((ff, tf, If) => {
            1 === tf ? (0, Pb.reportMemoryShed)(ff, If, HE) : console.warn(`${UE} wasm memory: shed again (${ff}): shed ${tf}`, If.wasmMemoryShed)
          }), (() => qf.addDistanceInUse()));
          const ff = (0, cb.ab)(Zf);
          Lt.setFootprint(new yn.c(et, {
            storedChunks: () => Mf.kG(),
            gpuBytes: () => {
              var tf;
              return null !== (tf = null === ff || void 0 === ff ? void 0 : ff.lG()) && void 0 !== tf ? tf : 0
            },
            jsHeapBytes: yn.i,
            jsHeapFloorBytes: (0, yn.g)((0, Mb.e)())
          })), (0, Wb.g)("wasm", Lt, qD)
        }
        window.addEventListener("pagehide", az), document.addEventListener("visibilitychange", BD), window.addEventListener("pagehide", QD), window.addEventListener("pagehide", JD), window.addEventListener("pagehide", rD), !1;
        const [nt, Et] = (0, hb.g)();
        fc = (0, Nb.n)((ff => {
          const tf = (0, Nb.v)(ff, (0, Nb.l)());
          return qf.setChunkAddDistance(tf.horizontal, tf.vertical)
        }), {
          horizontal: nt,
          vertical: Et
        }), qf.setAmbientOcclusion(!0 !== xf.l.getItem("disableAmbientOcclusion")), qf.setPoseLod(!0 !== xf.l.getItem(Gf._)), qf.setReleaseHiddenDayNight(function(ff, tf) {
          return "ios" === ff || "rust_webgl1" === tf
        }((0, xb.pageOperatingSystem)(), (0, un.S)())), qf.setDebugLog(gI.X.Look, !0), qf.setDebugLog(gI.X.CameraSet, !0), (0, hn.startLookDebug)("wasm", {
          look: () => qf.takeDebugLog(gI.X.Look),
          cameraSets: () => qf.takeDebugLog(gI.X.CameraSet)
        }), (0, Oe.n)("remesh") && (qf.setDebugLog(gI.X.Remesh, !0), dt = () => qf.takeDebugLog(gI.X.Remesh), xn = new Zn((0, vn.j)(), dt));
        var dt;
        const ct = function(ff, tf, If, bf) {
          const ef = new EL,
            Lf = ff => xf.l.getItem(ff);
          ef.sync(Lf, tf), (0, rI.U)();
          const nf = (0, af.g)("customBindingsChanged", (() => {
            ef.sync(Lf, tf)
          }));
          (0, ee.l)(tf);
          const Ef = new Set,
            df = (0, Hf.t)((() => {
              var ff;
              Ef.size > 0 && sL() && !0 === (null === (ff = (0, ft.i)()) || void 0 === ff ? void 0 : ff.localPlayerAlive()) && af.f.Os("usedKeyboard")
            })),
            sf = Fe.e.heldSizer((() => (0, yI.n)(ff))),
            Df = ge(ff, tf, {
              prevents: ff => ef.prevents(ff) && !(0, Le.A)(),
              keyPressed: ff => {
                ef.moves(ff) && (Ef.add(ff), sL() ? af.f.Os("usedKeyboard") : Ie.i && (0, Ot.f)(Ot.c.get("gameState")) && !(0, Le.n)() && af.f.Os(Xf.G))
              },
              keyReleased: ff => {
                Ef.delete(ff)
              },
              keysReleased: () => {
                Ef.clear()
              },
              resized: () => {
                dL.i.measure(ff.getBoundingClientRect()), (0, He.l)()
              },
              sizeCanvas: sf,
              watchRenderScale: tf => {
                const If = (0, yI.o)(ff, tf),
                  bf = Fe.e.onRelease(tf),
                  ef = pe.d.onRelease(tf);
                return () => {
                  If(), bf(), ef()
                }
              },
              coverHeld: () => pe.d.isHeld(),
              touchStarting: () => {
                dL.i.measure(ff.getBoundingClientRect())
              },
              viewShown: If,
              touchUiShown: () => Ot.c.get("isTouchScreen"),
              ctrlCombosAreGames: sL,
              inspect: (ff, tf, If) => {
                ef.checks(tf, If) && bf(ff)
              },
              canLock: () => Ne(ff)
            }),
            zf = (0, Tb.c)(tf);
          return () => {
            nf(), df(), (0, ee.l)(null), zf(), Df()
          }
        }(Uf, ((ff, tf, If, bf, ef) => {
          dz(qf, (() => {
            qf.rings.input.writeRecord(ff, tf, If, bf, ef)
          })), !xa && (0, oL.d)(ff, ef) && (0, oL.b)((() => {
            WE !== qf || Yc || qf.isStopped || !ND() || TD(qf, !1, "budget", !1)
          }))
        }), (() => kc), (ff => {
          var tf;
          null === (tf = Ja) || void 0 === tf || tf.onEvent(ff)
        }));
        if (qf.isStopped) return ct(), null;
        da = ct;
        const st = () => !qf.isStopped && !Qc;
        if (qf.isStopped) return null;
        Vc = (0, xt.R)((() => {
          "call" === (0, xt.n)() && qf.crash(zb.B, (0, xt.k)())
        }));
        const Dt = (0, zb.Y)(qf.rings.worker, (() => {
          TD(qf, !1, document.hidden ? "all" : "budget")
        }));
        ca = function(ff, tf, If) {
          return cz().then((ff => {
            let {
              prefetchWorldgenWorker: tf
            } = ff;
            tf()
          }), (() => {})), new Hn({
            module: (0, xt.r)(),
            decodeSettings: ff => {
              const tf = (0, ft.u)();
              if (null === tf) throw new Error("no game code to decode the world-gen seed with");
              return tf.decodeMapSettings(ff)
            },
            loadWorker: sz,
            onMapWithoutWorldgen: () => {
              Dz((ff => {
                let {
                  stopWorldgenWorkerPrefetch: tf
                } = ff;
                tf()
              }))
            },
            onLoadFailed: ff => {
              (0, Pb.reportWorldgenLoadFailure)(ff, HE)
            },
            onWorkerLost: (ff, tf) => {
              !async function(ff, tf, If) {
                const bf = ff === gn || ff.startsWith(pn);
                if (!bf || tf) return void If.Vs(bf);
                const ef = () => {
                  If.Vs(!0)
                };
                let Lf;
                try {
                  Lf = await If.scriptUrl()
                } catch {
                  return void ef()
                }
                await If.staleOr({
                  site: zb.L,
                  error: new Error(`a world-gen worker's load failed (${ff}): ${Lf}`),
                  urls: [Lf]
                }, ef)
              }(ff, tf, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ff
                  } = await cz();
                  return ff()
                },
                staleOr: (ff, tf) => Cz(ff, tf, {
                  stillWanted: If
                }),
                Vs: tf => {
                  (0, Pb.reportWorldgenWorkerLost)(ff, tf, HE, {
                    build: (0, JL.j)(),
                    ageMs: (0, Gb.x)()
                  })
                }
              })
            },
            onStartTimeout: ff => {
              (0, Pb.reportWorkerStartTimeout)(zb.L, ff, HE)
            },
            onGaveUp: ff => {
              (0, Pb.reportWorldgenGaveUp)(ff, HE)
            },
            onMemoryStats: ff => {
              var tf;
              null === (tf = Xa) || void 0 === tf || tf.noteWorldgen(ff)
            },
            onMemoryGone: () => {
              var ff;
              null === (ff = Xa) || void 0 === ff || ff.worldgenGone()
            },
            write: (If, bf, ef, Lf, nf) => {
              dz(ff, (() => {
                ff.rings.worker.writeWorkerRecord(If, bf, ef, 0, Lf, nf) || ff.crash(zb.L, `a world-gen record of kind ${bf} did not fit the worker-in ring`)
              })), tf()
            }
          })
        }(qf, Dt, st), ua = function(ff, tf) {
          return new yL({
            module: (0, xt.r)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ff
              }, tf] = await Promise.all([If.e(55).then((() => If(54277))), Promise.resolve().then((() => If(99))).then((ff => {
                let {
                  isMobile: tf
                } = ff;
                return tf()
              }), (() => !1))]);
              return {
                create: ff,
                count: (0, zI.d)(tf),
                maxKeptLightStates: tf || (0, DI.n)() ? 1 : void 0
              }
            },
            write: (If, bf, ef, Lf, nf, Ef) => {
              (0, He.j)(), dz(ff, (() => {
                ff.rings.worker.writeWorkerRecord(If, bf, ef, Lf, nf, Ef) || ff.crash(zb.v, `a meshing record of kind ${bf} did not fit the worker-in ring`)
              })), tf()
            },
            onWorkerLost: ff => {
              (0, Pb.reportWorkerLost)(zb.v, ff, HE)
            },
            onLightFault: (ff, tf) => {
              (0, Pb.reportLightFault)(ff, tf, HE)
            },
            onStartTimeout: ff => {
              (0, Pb.reportWorkerStartTimeout)(zb.v, ff, HE)
            },
            onMemoryStats: (ff, tf) => {
              var If;
              null === (If = Xa) || void 0 === If || If.noteMeshWorker(ff, tf)
            },
            onMemoryGone: ff => {
              var tf;
              null === (tf = Xa) || void 0 === tf || tf.meshWorkerGone(ff)
            },
            fail: (tf, If) => {
              const bf = () => {
                ff.crash(zb.v, void 0 === If ? tf : new Error(tf, {
                  cause: If
                }))
              };
              void 0 !== If ? Cz({
                site: zb.v,
                error: If
              }, bf) : bf()
            }
          })
        }(qf, Dt), zs();
        const zt = (0, tn.q)(dI.clientSideServerUrls.staticUrl, {
            onTableFailed: ff => {
              Cz({
                site: Pb.MODEL_FEED_SITE,
                error: ff
              }, (() => {}), {
                stillWanted: st
              })
            },
            packUrl: ff => {
              var tf, If;
              return null !== (tf = null === (If = bD()) || void 0 === If ? void 0 : If.modelUrl(ff)) && void 0 !== tf ? tf : null
            }
          }),
          ut = function(ff, tf, If) {
            const bf = If => {
              var bf, ef;
              return null !== (bf = null === (ef = tf()) || void 0 === ef ? void 0 : ef.drawnUrl(If)) && void 0 !== bf ? bf : ff.url(If)
            };
            return (0, HL.h)((0, GL.o)(bf), If)
          }(zt, (() => Ta), bD),
          Xt = new GL.h(ut, (ff => {
            console.warn(`${UE} image ${ff.key.kind}:${ff.key.index}:${ff.key.word} failed`, ff.error)
          }));
        Ba = Xt, Qa = new gL(qf, ut, ((ff, tf) => {
          void 0 === tf ? console.warn(`${UE} ${ff}`) : LD(ff, tf)
        }));
        const ot = new FL.i(zt, function(ff, tf) {
          let bf = !1,
            ef = null,
            Lf = null;
          const nf = {
              onUnavailable: (If, bf) => {
                Lf ??= Cz({
                  site: Pb.MODEL_POOL_SITE,
                  error: If,
                  urls: bf
                }, (() => {
                  (0, Pb.reportModelPoolFailure)(If, ff)
                }), {
                  stillWanted: tf
                })
              },
              onWorkerLost: tf => {
                (0, Pb.reportWorkerLost)(Pb.MODEL_POOL_SITE, tf, ff)
              },
              onModuleRetry: (tf, If) => {
                (0, Pb.reportModelsModuleRetry)(tf, If, ff)
              }
            },
            Ef = If.e(57).then((() => If(54286))).then((ff => {
              let {
                pageModelPool: tf
              } = ff;
              if (bf) return null;
              const If = tf(nf);
              return ef = If.unlisten, Oa = If.pool, zs(), If.pool
            }), (ff => (bf || nf.onUnavailable(ff, void 0), null)));
          return ka = () => {
            var ff;
            bf = !0, null === (ff = ef) || void 0 === ff || ff(), Oa = null
          }, (ff, tf) => Ef.then((If => {
            var bf;
            return null !== (bf = null === If || void 0 === If ? void 0 : If.build(ff, tf)) && void 0 !== bf ? bf : (0, In.n)(ff, "the model workers did not load")
          })).then((ff => null !== Lf && (0, In.e)(ff) ? Lf.then((() => ff)) : ff))
        }(Wf, st), (ff => {
          ff.startup ? (MD(), Cz({
            site: Pb.MODEL_FEED_SITE,
            error: ff.error,
            urls: "" === ff.url ? void 0 : [ff.url]
          }, (() => {
            (0, Pb.reportModelFailure)(ff, Wf)
          }))) : (0, Pb.reportModelFailure)(ff, Wf)
        }), {
          onWritten: (ff, tf) => {
            Xt.glbWritten(ff, tf)
          },
          onTaken: (ff, tf) => {
            Xt.glbTaken(ff, tf)
          },
          onPackFileFailed: (ff, tf) => {
            console.warn(`${UE} the texture pack's model file ${ff} failed: the shipped one loads`, tf)
          }
        });
        Ta = ot;
        const Ct = new ML.g(qf);
        pE = Ct, Ct.swap((ff => {
          const tf = () => {
            (0, Pb.reportTerrainTextureFailure)(ff, Wf)
          };
          if (tc) return void tf();
          const If = () => !tc,
            bf = null === ff.url ? void 0 : [ff.url];
          Cz({
            site: zb.I,
            error: ff.error,
            urls: bf
          }, tf, {
            stillWanted: If
          })
        })).then((ff => {
          null !== ff && (ff || qf.isStopped || console.warn(`${UE} the core refused the terrain textures: terrain draws untextured`), Ra(qf))
        }));
        const wt = new WI(qf, ((ff, tf) => {
          console.warn(`${UE} ${ff}`, ...void 0 === tf ? [] : [tf])
        }));
        wt.feed(), null !== uf && function(ff, tf, bf, ef, Lf, nf) {
          let Ef = null,
            df = null,
            sf = !1;
          const Df = {
            textures: null,
            stop: () => {
              var ff, tf;
              sf = !0, null === (ff = df) || void 0 === ff || ff(), null === (tf = Ef) || void 0 === tf || tf(), fn.e.setSettled(null), null !== fa && Mc.clear(fa)
            }
          };
          gE = Df, df = nD().follow((df => {
            null !== df && Promise.all([If.e(265), If.e(60)]).then((() => If(54250))).then((If => {
              let {
                PackTextures: zf
              } = If;
              if (sf || ff.isStopped) return;
              const uf = new zf({
                feed: df,
                terrain: tf,
                backend: bf,
                stopped: () => ff.isStopped,
                landed: () => {
                  Ra(ff)
                },
                packSwapped: () => {
                  (0, HL.e)(ef), nf.feed((() => async function(ff) {
                    const tf = null === ff ? null : await ff.averageColours;
                    return null === tf ? qI() : MI(tf)
                  }(uf.assets))), (0, pL.h)(uf.files()), Lf.refresh().then((ff => {
                    null !== ff && console.info(`${UE} texture pack models: ${ff.resent} of ${ff.delivered} files written again, ${ff.refetched} refetched`)
                  }))
                },
                settled: (ff, tf, If) => {
                  var bf;
                  (fn.e.setSettled({
                    state: ff,
                    files: tf
                  }), function(ff, tf, If) {
                    const bf = null === ff.gameSource && (0, yb.d)(ff.pack);
                    if (null === tf) return;
                    const ef = (0, Rb.i)(tf.error),
                      Lf = bf ? "settings" : tf.source;
                    af.f.Os(Rb.e, {
                      failure: ef,
                      source: Lf,
                      pack: mb(ff)
                    }), (0, Pb.reportTexturePackKeptOut)(Lf, ef, tf.error, If)
                  }(ff, If, HE), null === If) && function(ff) {
                    const tf = fa;
                    null !== tf && Mc.apply(tf, ff).then((tf => {
                      tf && ff && console.info(`${UE} the texture pack's animations are in (${Object.keys(ff).length} files)`)
                    }))
                  }(null === (bf = ff.pack) || void 0 === bf ? void 0 : bf.animations)
                },
                settling: () => {
                  fn.e.setSettled(null)
                },
                warn: LD,
                maxTextureSize: () => Promise.resolve((0, cb.Cb)(document.createElement("canvas")))
              });
              Df.textures = uf, Ef = uf.start()
            }), (ff => {
              console.warn(`${UE} the texture pack's terrain didn't load: the built atlas stays`, ff)
            }))
          }))
        }(qf, Ct, uf, Xt, ot, wt);
        const Ut = () => {
            qf.setTextureLayers("")
          },
          Jt = ff => {
            (aI ??= If.e(75).then((() => If(54294))).then((ff => {
              let {
                TEXTURE_NAMES: tf
              } = ff;
              return tf
            }), (ff => {
              throw aI = null, ff
            })), aI).then((ff => {
              qf.setTextureLayers(ff) || qf.isStopped || (console.warn(`${UE} the core refused the texture names: textured Boxes draw textureNotFound`), Ut())
            }), (tf => {
              if (qf.isStopped) return;
              const [If, ...bf] = ff;
              void 0 === If ? Cz({
                site: Pb.TEXTURE_NAMES_SITE,
                error: tf
              }, (() => {
                console.warn(`${UE} the texture names didn't load, so textured Boxes draw textureNotFound`, tf), Ut()
              }), {
                stillWanted: st
              }) : setTimeout((() => {
                Jt(bf)
              }), If)
            }))
          };
        if (Jt(PE), null !== uf && !await async function(ff, tf, If, bf, ef, Lf) {
            var nf;
            const Ef = (0, cb.ab)(If);
            if (null === Ef) return ff.crash(rE, new Error(`this ${bf} build has no openRenderer`)), !1;
            let af;
            Rd = Ef;
            try {
              var df, sf, Df, zf;
              const nf = null !== (df = null === (sf = iE) || void 0 === sf ? void 0 : sf.pagePreviews()) && void 0 !== df ? df : null,
                uf = null !== (Df = null === (zf = iE) || void 0 === zf ? void 0 : zf.previewModule(If)) && void 0 !== Df ? Df : null;
              if (null === nf || null === uf) {
                null === nf || void 0 === nf || nf.endSession(!1), af = (0, yI.c)().sampleCount, await (0, cb.f)(tf, Ef, Lf, tD, af, await ef), CI.d.noteOpened();
                const ff = (0, cb.v)(If);
                null === ff && console.warn(`${UE} this ${bf} build has no image registry: sky and model images won't show`), (0, iL.f)(ff)
              } else {
                (0, un.f)() && await (0, Tt.g)();
                const If = (0, un.U)();
                if (null !== If) {
                  const tf = (0, Db.i)(Ef),
                    bf = `${If.why}${void 0===tf?"":` (${tf.message})`}`;
                  return ff.crash(Pb.RENDER_RELOAD_SITE, If.webgpu ? new Error(bf) : new Pb.GraphicsLostError(bf)), !1
                }
                af = await nf.bindSession(uf, tf, (async ff => (0, cb.F)(Ef, rE, Lf, ff, tD, await ef)))
              }
            } catch (Nt) {
              return function(ff) {
                if (!Oc || !(0, sb.l)(ff) || (0, un.f)()) return !1;
                if (!(0, fI.l)()) return fI.r && (ff.message += ps), !1;
                return (0, fI.w)(), (0, Pb.reportGlOpenReload)(ff.message), Fs(), Hs(`the renderer couldn't open (${ff.message})`), !0
              }(Nt) || ff.crash(rE, Nt), !1
            }(function(ff, tf) {
              const If = ff,
                {
                  requestCapture: bf,
                  takeCapture: ef
                } = If;
              if ("function" !== typeof bf || "function" !== typeof ef) return;
              const Lf = {
                request() {
                  bf.call(If, tf)
                },
                take() {
                  var ff;
                  return null !== (ff = ef.call(If)) && void 0 !== ff ? ff : null
                }
              };
              window[An] = Lf
            })(tf, af), Zd = af, Sd = !0;
            const uf = performance.now();
            return jd.boundAtMs = null !== (nf = (0, un.Y)()) && void 0 !== nf ? nf : uf, jd.indirectHangs = (0, un.M)(), jd.restoresSkipped = (0, un._)(), console.info(`${UE} ${bf} renderer bound at ${Math.round(uf)} ms`), !ff.isStopped
          }(qf, Mf, Zf, uf, Cf, Jf)) return null;
        null !== uf && null !== rf && (Wd = new ye(rf, Jf !== Uf, {
          runMid: ff => Yc || xa ? gI.Mb.Refused : qf.renderMid(ff),
          midRefusal: ff => Yc || xa ? ma : qf.midRefusal(ff),
          inGame: () => kc && vD() && uD()
        }));
        if (null !== uf) {
          var kt, Kt, lt;
          (0, gt.o)(uf);
          const ff = function(ff, tf, If) {
            return {
              canvas: tf,
              maxTextureSize: cn,
              qs: If,
              resize: (ff, tf, If) => {
                (0, ee.t)(gI.ub.Resize, 0, ff / If, tf / If, (0, ee.j)(If))
              },
              restoreSize: () => {
                const tf = (0, yI.n)(ff);
                null !== tf && (0, ee.t)(gI.ub.Resize, 0, tf.cssWidth, tf.cssHeight, (0, ee.j)(tf.renderScale))
              },
              onFrameDrawn: ff => (sn.add(ff), () => {
                sn.delete(ff)
              })
            }
          }(Uf, Jf, (() => !qf.isStopped && vD()));
          Vd = ff, If.e(248).then((() => If(37213))).then((tf => {
            let {
              devTools: If
            } = tf;
            qf.isStopped || If.setHost(zn(ff))
          }), (ff => {
            console.warn(`${UE} the developer tools didn't load: no captures this session`, ff)
          }));
          const tf = "webgpu" === uf && null !== (kt = null === zf || void 0 === zf || null === (Kt = zf.adapter) || void 0 === Kt ? void 0 : Kt.vendor) && void 0 !== kt ? kt : null;
          xd = {
            backend: uf,
            canvas: Jf,
            element: Uf,
            fallbackReason: null !== (lt = null === zf || void 0 === zf ? void 0 : zf.reason) && void 0 !== lt ? lt : null,
            adapterVendor: tf
          }, DD();
          try {
            (0, He.v)(uf, Jf, tf)
          } catch (Nt) {
            (0, He.y)(), console.error(`${UE} the quality steps didn't start`, Nt)
          }
        }
        const {
          storagePullBreaks: Bt,
          splitPassBreaks: Qt
        } = await Cf;
        Qt && console.warn(`${UE} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Yt = function(ff, tf, If) {
          var bf;
          const ef = null !== (bf = null === ff || void 0 === ff ? void 0 : ff.reason) && void 0 !== bf ? bf : "none";
          return Sn.has(ef) ? {
            messageKey: tf ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === ef && "override" === (null === ff || void 0 === ff ? void 0 : ff.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Vn.has(ef) && !If ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(zf, (0, wI.l)(), (0, JI.d)());
        if ((0, Oe.n)("webgpuloss")) {
          var At, St;
          const ff = {
            backend: uf,
            reason: null !== (At = null === zf || void 0 === zf ? void 0 : zf.reason) && void 0 !== At ? At : null,
            source: null !== (St = null === zf || void 0 === zf ? void 0 : zf.source) && void 0 !== St ? St : null,
            storagePullBreaks: Bt,
            noWebGpu: Yt.messageKey
          };
          (0, mn.e)((tf => {
            tf.noteWasmPick(ff)
          }))
        }
        const Vt = "webgpu" === uf;
        if (Aa = (0, rt.g)(Vt ? qf : null, Vt && null !== (nf = null === (Ef = iE) || void 0 === Ef ? void 0 : Ef.pagePreviews().yD) && void 0 !== nf ? nf : null, Yt, LD), Yc) return null;
        if (Lt.reserveAtJoin((0, vL.h)(null !== Ff && void 0 !== Ff ? Ff : Ab.e)), qf.isStopped) return null;
        const Pt = function() {
            const ff = (0, Qn.e)();
            return null === ff ? null : new Yn(ff)
          }(),
          yt = ff => {
            var tf, If;
            if (WE === qf) {
              if (va = performance.now(), Na = !1, null !== Pt && void 0 !== Pt && Pt.skips(ff, uD())) return ia++, void requestAnimationFrame(yt);
              if (null === (tf = Wd) || void 0 === tf || tf.animationFrame(ff), null !== Md) try {
                Md.animationFrame(ff)
              } catch (Nt) {
                XD(Nt)
              }
              if (function(ff, tf) {
                  return tf && !Yc && !xa && ND() && vD() && ff.framePaces(performance.now())
                }(qf, kc)) {
                var bf;
                if (ia++, dc.animationFrame(va, "paced", kc), qf.writePendingInput(), (0, Hf.f)(ff, OD), zD(!1, ff), null !== Md) try {
                  Md.framePaced()
                } catch (Nt) {
                  XD(Nt)
                }
                return null === (bf = Wd) || void 0 === bf || bf.afterAnimationFrame(ff, "paced", va), void requestAnimationFrame(yt)
              }
              TD(qf, kc, "budget", !0, "animationFrame") && (dc.animationFrame(va, qf.lastFrameKind, kc), (0, TI.k)(qf.lastFrameKind) && vD() && (0, Hf.f)(ff, OD), zD(kc && Cc, ff), wc.frame(qf.lastFrameKind, kc && vD(), ff), rc.frame(qf.lastFrameKind, kc && vD()), (0, TI.d)(qf.lastFrameKind) && wI.C.drew(), fz(qf), Lt.afterFrame(), null === (If = Wd) || void 0 === If || If.afterAnimationFrame(ff, qf.lastFrameKind, va), requestAnimationFrame(yt))
            }
          },
          mt = () => {
            requestAnimationFrame(yt), qf.warmBeforeJoin((0, rL.b)(null), zb.p.Home)
          };
        ! function(ff, tf) {
          return function(ff, tf, If) {
            return "after_answer" === If && ff && "webgpu" !== tf
          }(ff, tf, nI.d.wasm_boot_after_matchmake_v1)
        }(Oc, uf) ? mt(): (0, LI.h)(mE).then((() => {
          Yc || qf.isStopped || mt()
        }));
        0 === Pc && function(ff) {
          if (ff.has("inputLog") && (0, aL.e)((ff => {
              let {
                action: tf,
                down: If,
                press: bf
              } = ff;
              console.info(`${cL} input ${tf} ${If?"down":"up"} press ${bf} at ${performance.now().toFixed(1)}`)
            })), ff.has("inputDump")) {
            const ff = [];
            DL = ff, Object.assign(window, {
              bloxdInputDump: () => ff.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Ua = function(ff) {
          let tf = null;
          const If = () => {
              null !== tf && (clearInterval(tf), tf = null)
            },
            bf = () => {
              document.hidden ? tf ??= setInterval((() => {
                Xz(ff) || If()
              }), RE) : If()
            };
          return document.addEventListener("visibilitychange", bf), bf(), () => {
            If(), document.removeEventListener("visibilitychange", bf)
          }
        }(qf), qf
      })(ff).then((ff => {
        var If;
        (tf(HE), La(null !== ff), null !== ff ? (kf = performance.now(), yf("ok"), cc.reach("core_ready", performance.now())) : (Pf(), cc.done()), Ia(ff), null === ff) ? null === (If = iE) || void 0 === If || If.pagePreviews().endSession(null === (0, xt.n)()): ja("booted")
      }), (ff => {
        tf(HE), La(!1), Pf(), cc.done(), Ia(null), pD({
          site: TE,
          error: ff,
          header: null
        }, HE)
      }))
    }

    function ic() {
      const ff = fa;
      null !== ff && mc().then((tf => {
        let {
          pageBuiltInAnimationPack: If
        } = tf;
        If().provide(ff)
      }), (ff => {
        console.warn(`${UE} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ff)
      }))
    }
    const Mc = new class {
      constructor(ff) {
        this.deps = ff, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(ff, tf) {
        return this.load(ff, tf, 0)
      }
      async load(ff, tf, If) {
        var bf;
        const ef = ++this.latest,
          Lf = this.deps.compiler;
        if (void 0 === tf || null === tf || "object" !== typeof tf || 0 === Object.keys(tf).length || null === Lf) return this.drop(ff), !1;
        if ((null === (bf = this.held) || void 0 === bf ? void 0 : bf.module) === ff && (0, Lb.wd)(this.held.files, tf)) return !1;
        try {
          const [If, bf] = await Promise.all([Lf(), this.deps.builtIns()]);
          if (ef !== this.latest) return !1;
          const nf = await If(tf, db, {
            builtIns: bf
          });
          if (ef !== this.latest) return !1;
          const Ef = this.call(ff, nf);
          if (void 0 === Ef) throw new ab("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ff,
              files: tf
            },
            function(ff) {
              for (let tf = 0; tf + 2 < ff.length; tf += 3) {
                ("error" === ff[tf] ? console.error : console.warn)(`Animation for the texture pack: ${ff[tf+1]}: ${ff[tf+2]}`)
              }
            }(Ef), !0
        } catch (Ef) {
          var nf;
          if (ef !== this.latest) return !1;
          this.drop(ff), 0 === If && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Ef);
          const bf = (null !== (nf = this.deps.retryAfterMs) && void 0 !== nf ? nf : Eb)[If];
          return void 0 === bf || Ef instanceof ab || (0, nb.j)(ff) || setTimeout((() => {
            ef === this.latest && this.load(ff, tf, If + 1)
          }), bf), !1
        }
      }
      call(ff, tf) {
        try {
          return ff.sG(tf)
        } catch (If) {
          throw (0, nb.l)(ff, If), If
        }
      }
      clear(ff) {
        this.latest++, this.drop(ff)
      }
      drop(ff) {
        const tf = this.held;
        if (this.held = null, (null === tf || void 0 === tf ? void 0 : tf.module) === ff && !(0, nb.j)(ff)) try {
          this.call(ff, null)
        } catch {}
      }
    }({
      compiler: tb.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ff
        } = await mc();
        return ff().whenSet()
      },
      warn: LD
    });
    async function Wc(ff, tf) {
      let bf = !1;
      await qc({
        matchmake: async () => {
          const {
            guestJoinTarget: ef,
            guestJoinWithPack: Lf
          } = await If.e(148).then((() => If(54210)));
          return bf ? ef(ff, tf, aD()) : (bf = !0, Lf(ff, tf, (tf => dD(ff, tf)), aD))
        },
        onFailure: ff => {
          (0, Pb.showJoinFailure)(ff, HE)
        },
        rejoin: os,
        invalidateTrafficCode: Cs
      })
    }
    async function qc(ff) {
      var tf;
      let {
        matchmake: If,
        onFailure: ef,
        rejoin: Lf,
        invalidateTrafficCode: nf,
        pageReady: Ef,
        signal: af
      } = ff;
      const df = () => !0 === (null === af || void 0 === af ? void 0 : af.aborted);
      let sf;
      null === (tf = Rc) || void 0 === tf || tf.cancel();
      const Df = fn.e.rejoinHold();
      Ld = null, SD(), (0, ib.g)();
      const zf = (0, Gb.Z)("wasm", Lz);
      let uf = !1,
        of = performance.now();
      try {
        if (!await na) return {
          kind: "stopped"
        };
        if (df()) return {
          kind: "Ht"
        };
        hc().catch((() => {}));
        let ff = await If();
        var Cf, wf;
        if (of = performance.now(), !df()) ez(null !== (Cf = null === (wf = ff.target.session) || void 0 === wf ? void 0 : wf.gameNameWithVariation) && void 0 !== Cf ? Cf : null);
        const tf = () => performance.now() - ff.matchedAt <= ff.freshMs,
          bf = pc(ff.target).catch((() => {}));
        if (tf() && !df() && (sf = new AL(ff.target, {
            signal: af
          })), df()) {
          if (jc) return {
            kind: "Ht"
          }
        } else gD();
        const ef = performance.now();
        let nf = () => {};
        df() || (nf = function(ff, tf) {
          hf(), ff || Qf || null !== Bf && "ok" !== Bf || (Qf = !0, (0, Xf.D)("wasm_boot_wait", performance.now(), `${lf}:${tf()}:${(0,Uf.m)()}`)), Sf++;
          let If = !1;
          return () => {
            If || (If = !0, Sf--)
          }
        }(ta, it.l), null === af || void 0 === af || af.addEventListener("abort", nf, {
          once: !0
        }));
        const Df = await ea;
        if (nf(), null === af || void 0 === af || af.removeEventListener("abort", nf), null === Df) return {
          kind: "stopped"
        };
        var Yf;
        if (function(ff) {
            var tf, If;
            if (Jf.e.markGameEngineConstructed(), Kf) return;
            Kf = !0;
            const bf = Math.max(ff, null !== (tf = Tf) && void 0 !== tf ? tf : ff);
            (0, rf.k)("ready", Math.max(0, (null !== (If = Of) && void 0 !== If ? If : bf) - bf) / 1e3)
          }(ef), df() || (null !== Of && null !== kf ? (0, Xf.D)("wasm_core_ready", kf) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ff.target.session && za(ff.target.session.gameNameWithVariation)), await bf, !tf() && !df()) null === (Yf = sf) || void 0 === Yf || Yf.rematched(), ff = await If(), of = performance.now();
        if (df()) return {
          kind: "Ht"
        };
        const zf = await async function(ff) {
          var tf, If, bf;
          let {
            signal: ef,
            rejoin: Lf = null,
            early: nf,
            pageReady: Ef
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== ef && void 0 !== ef && ef.aborted) throw new DOMException("the join was left", "AbortError");
          const af = (df = Jd, sf = performance.now(), null !== df && sf - df < wL);
          var df, sf;
          Jd = null;
          const Df = new AbortController,
            zf = null !== (tf = null === (If = ff.session) || void 0 === If ? void 0 : If.gameNameWithVariation) && void 0 !== tf ? tf : null;
          ez(zf), ts({
            controller: Df,
            game: zf
          }), rd = null, null === (bf = Kd) || void 0 === bf || bf.abort(), Kd = null, Bd = !1, Qd = null, Yd.clear();
          const uf = () => {
            (0, cI.j)(Df, (0, cI.f)(ef))
          };
          null === ef || void 0 === ef || ef.addEventListener("abort", uf, {
            once: !0
          }), gD();
          try {
            var of, Cf, wf, Uf, Jf, rf, Tf;
            const tf = await ea;
            if (null === tf || tf.isStopped || Yc) throw new Error("no core is running to join a game with");
            if (tf.warmBeforeJoin((0, rL.b)(null !== (of = null === (Cf = ff.session) || void 0 === Cf ? void 0 : Cf.gameNameWithVariation) && void 0 !== of ? of : null), zb.p.Play), ff.session && null !== Aa) {
              const tf = await Hc(Aa.join(ff.session.gameNameWithVariation), Df.signal);
              if ((0, Oe.n)("webgpuloss")) {
                const If = ff.session.gameNameWithVariation,
                  bf = Aa.couldntRunInJoinedGame();
                (0, mn.e)((ff => ff.noteWasmJoin(If, tf, bf)))
              }
              if (null !== tf) throw new rt.e(tf)
            } else null !== Aa && await Hc(Aa.joinWithoutGame(), Df.signal);
            const [, , , {
              joinRoom: If
            }] = await Hc(Promise.all([(0, ft.m)(tf), pc(ff), null === Ef || void 0 === Ef ? void 0 : Ef(), hc()]), Df.signal), bf = ff.session, ef = bf ? {
              ...rs,
              attachSocket: tf => {
                const If = Qs(tf, ff.endpoint);
                var ef;
                null !== If && (dd = {
                  conn: If,
                  info: bf
                }, null === (ef = cd) || void 0 === ef || ef(bf.playerDbId));
                return If
              }
            } : rs, df = await If(ef, ff, {
              signal: Df.signal,
              early: nf
            }).catch((ff => {
              throw function(ff) {
                if (!(ff instanceof Dt.d)) return ff;
                if ("roomError" === ff.stage && null !== Qd) return gc(new Dt.d(ff.message, ff.stage, ff.code, Qd), ff);
                const tf = "closed" === ff.stage && null !== Td ? Yd.get(Td.conn) : void 0;
                return void 0 === tf ? ff : gc(new Dt.d(ff.message, ff.stage, tf.code, null, ff.socketOpened), ff)
              }(ff)
            }));
            if (ed !== Df) throw df.leave(), new DOMException("the join was left", "AbortError");
            Es(df), null === (wf = ua) || void 0 === wf || wf.newGame();
            const sf = function(ff, tf) {
              var If, bf;
              const {
                session: ef
              } = ff, Lf = void 0 === ef ? ff.joinOptions.lobbyName : ef.lobbyName;
              return {
                endpoint: ff.endpoint,
                game: null !== (If = null === ef || void 0 === ef ? void 0 : ef.gameNameWithVariation) && void 0 !== If ? If : ff.roomName,
                lobby: String(null !== Lf && void 0 !== Lf ? Lf : null),
                sessionId: tf,
                postCookies: null !== (bf = ff.postCookies) && void 0 !== bf ? bf : null
              }
            }(ff, df.seat.sessionId);
            bd.set(df, sf), BL(sf);
            const zf = performance.now(),
              uf = {
                conn: df.conn,
                rejoin: Lf,
                game: null !== (Uf = null === (Jf = ff.session) || void 0 === Jf ? void 0 : Jf.gameNameWithVariation) && void 0 !== Uf ? Uf : "",
                joinedAt: zf,
                rejoinedAt: af ? zf : null,
                overflow: null
              };
            sd = uf,
              function(ff, tf) {
                ms();
                const If = {
                  endpoint: tf,
                  roomId: ff.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Bb({
                    reconnect: (ff, tf, bf) => async function(ff, tf, If, bf) {
                      const {
                        roomId: ef,
                        roomToken: Lf
                      } = vs(ff, tf), nf = WE;
                      if (null === nf || nf.isStopped || Yc) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Ef
                      } = await Hc(hc(), If), af = {
                        ...rs,
                        attachSocket: tf => Dd !== ff || 0 === ff.heldConn ? (tf.close(), null) : Qs(tf, ff.endpoint, !0)
                      };
                      return Ef(af, ff.endpoint, ef, Lf, {
                        signal: If,
                        onAttached: bf
                      })
                    }(If, ff, tf, bf),
                    releaseSeat: ff => {
                      !async function(ff, tf) {
                        const {
                          roomId: If,
                          roomToken: bf
                        } = vs(ff, tf);
                        try {
                          const {
                            leaveHeldSeat: tf
                          } = await hc();
                          await tf(ff.endpoint, If, bf)
                        } catch (ef) {
                          console.warn(`${UE} the held seat of a game left while it reconnected couldn't be released`, ef)
                        }
                      }(If, ff)
                    },
                    isLive: () => Dd === If && null !== sd && !Yc,
                    rV: ff => {
                      Ud = ff, ys()
                    },
                    onReconnected: ff => {
                      ! function(ff) {
                        const tf = Id;
                        if (null !== tf && tf !== ff) {
                          const If = bd.get(tf);
                          void 0 !== If && bd.set(ff, If), uc === tf && (uc = ff),
                            function(ff, tf) {
                              VI === ff && (VI = tf)
                            }(tf, ff), tf.detach()
                        }
                        Es(ff)
                      }(ff)
                    },
                    onGaveUp: (ff, tf) => {
                      ! function(ff, tf, If) {
                        var bf, ef;
                        console.warn(`${UE} gave up reconnecting (${If.reason}, ${If.attempts} attempts)`, If.lastError), (0, Pb.reportReconnectGaveUp)(If, HE);
                        const Lf = null !== (bf = null === (ef = sd) || void 0 === ef ? void 0 : ef.rejoin) && void 0 !== bf ? bf : null;
                        hs(ff, "gaveUp"), ds();
                        const nf = {
                          code: ff.dropCode,
                          name: null,
                          reason: AE,
                          canReconnect: !tf,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Us(nf, tf ? null : Lf, !1, {
                          reasonKey: SE,
                          canPlayAgain: tf
                        })
                      }(If, ff, tf)
                    }
                  })
                };
                Dd = If, null !== zd && zd.conn === ff.conn && If.resume.onInitialInfo(zd)
              }(df, ff.endpoint), performance.mark(kn.d), null === (rf = gd) || void 0 === rf || rf.joined(), null === (Tf = pd) || void 0 === Tf || Tf.joined(), (0, Xf.D)("wasm_joined", zf), cc.reach("joined", zf), tf.warmBeforeJoin(new Uint32Array, zb.p.Joined), setTimeout((() => {
                Id === df && (0, Xf.p)()
              }), 0), ic(), console.info(`${UE} joined ${ff.roomName} as ${df.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Of = rd;
            rd = null, null !== Of && Ds(uf, Of.mask, Of.frames);
            const kf = Yd.get(df.conn);
            return Yd.clear(), void 0 !== kf && (Es(null), ws(df.conn, kf.code, kf.reason)), df
          } finally {
            var Of;
            null === ef || void 0 === ef || ef.removeEventListener("abort", uf), ed === Df && ns(Id, null), (null === (Of = Td) || void 0 === Of ? void 0 : Of.join) === Df && (Td = null)
          }
        }(ff.target, {
          signal: af,
          rejoin: Lf(ff.target),
          early: sf,
          pageReady: Ef
        });
        return uf = !0, {
          kind: "joined",
          game: zf
        }
      } catch (Vf) {
        if (Vf instanceof DOMException && "AbortError" === Vf.name || df()) return {
          kind: "Ht"
        };
        if (Yc) return {
          kind: "stopped"
        };
        if (Bd && (Bd = !1, await nf().catch((ff => {
            console.warn(`${UE} the cached traffic code could not be dropped`, ff)
          }))), !jc && null === await ea) return {
          kind: "stopped"
        };
        if (Vf instanceof rt.e) return ef(Vf, performance.now() - of), {
          kind: "failed",
          error: Vf,
          reloading: !1
        };
        const ff = Vf instanceof Dt.d && Vf.code === bf.c.outdatedVersion.code,
          tf = () => null === Id,
          If = await Cz({
            site: Pb.JOIN_SITE,
            error: Vf,
            outdated: ff
          }, (() => {
            ef(Vf, performance.now() - of)
          }), {
            stillWanted: tf
          });
        return {
          kind: "failed",
          error: Vf,
          reloading: If
        }
      } finally {
        var Af;
        uf || zf.end(), fn.e.releaseHold(Df);
        const ff = null === (Af = sf) || void 0 === Af ? void 0 : Af.release();
        ff && (0, Pb.reportUnusedSeat)(ff, HE)
      }
    }

    function gc(ff, tf) {
      return ff.stack = tf.stack, ff
    }

    function pc(ff) {
      return ff.session ? Da.forJoin(ff.session.gameNameWithVariation) : Promise.resolve()
    }

    function Fc(ff, tf) {
      Da.ahead(ff, tf)
    }

    function Hc(ff, tf) {
      return (0, cI.s)(tf), new Promise(((If, bf) => {
        const ef = () => {
          bf((0, cI.f)(tf))
        };
        tf.addEventListener("abort", ef, {
          once: !0
        }), ff.then((ff => {
          tf.removeEventListener("abort", ef), If(ff)
        }), (ff => {
          tf.removeEventListener("abort", ef), bf(ff)
        }))
      }))
    }

    function fs() {
      ts(null)
    }

    function ts(ff) {
      var tf, If, bf, ef;
      (lD(null === ff ? "left" : "replaced"), null === ff && cc.done(), null === (tf = pd) || void 0 === tf || tf.left(), function() {
        const ff = Dd;
        null !== ff && hs(ff, "left")
      }(), null === aa || aa.left) || (aa.left = !0, null === (ef = (0, ft.i)()) || void 0 === ef || ef.socketLeft(), (0, zf.t)({
        websocketUrl: null
      }));
      ed && (0, cI.j)(ed, new DOMException("the join was left", "AbortError")), ds(null !== ff), null === (If = Aa) || void 0 === If || If.leave();
      const Lf = Id;
      null !== ff && fn.e.setGame(ff.game), ns(null, null !== (bf = null === ff || void 0 === ff ? void 0 : ff.controller) && void 0 !== bf ? bf : null), null === Lf || void 0 === Lf || Lf.leave(), null === ff && (es = !0, Ls()), as(0), (0, eI.g)()
    }

    function Is() {
      return null !== WE && 0 !== (WE.headerWord(pI.K.LoadSteps) & pI._.PlayerBound) && ND() && !wc.isShown()
    }

    function bs() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const tf = performance.now();
      return (0, wb.q)(ff, tf - Od, tf - kd)
    }
    let es = !1;

    function Ls() {
      const ff = WE;
      !es || xa || kc || (es = !1, Yc || null === ff || ff.isStopped || ff.releaseLeftGame())
    }

    function ns(ff, tf) {
      null !== tf && tf !== ed && (Uc = document.hidden), null === ff ? Jc.end() : null === Id && Jc.join(Is), Id = ff, ed = tf, Xc.joined(ff), null === Id && null === ed || (es = !1), null === Id && null === ed && fn.e.setGame(void 0)
    }

    function Es(ff) {
      ns(ff, ed)
    }

    function as(ff) {
      const tf = WE;
      return null !== hE && !Yc && null !== tf && !tf.isStopped && (!!hE(Dt.i, 0, (0, Dt.u)(ff)) && (qa = !0, 0 === ff || xa || TD(tf, !1, "all"), !0))
    }

    function ds() {
      var ff, tf;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Gb.i)();
      const If = null !== (ff = null === (tf = sd) || void 0 === tf ? void 0 : tf.overflow) && void 0 !== ff ? ff : null;
      sd = null, null !== If && (0, Pb.reportEventOverflow)(If, HE)
    }

    function cs() {
      null !== Id || null !== ed ? fs() : Ys()
    }

    function ss(ff, tf) {
      console.warn(`${UE} the event buffer refused records in ${tf} frames (categories ${ff})`), Yc || (null !== sd ? Ds(sd, ff, tf) : null !== ed && function(ff, tf, If) {
        var bf;
        const ef = function(ff, tf) {
          return null === ff ? "drop" : ff.activated ? "keep" : 0 !== (tf & pI.A.NetSession) ? "fail" : "drop"
        }((null === (bf = Td) || void 0 === bf ? void 0 : bf.join) === ff ? Td : null, tf);
        "keep" === ef ? rd = {
          mask: tf,
          frames: If
        } : "fail" === ef && (0, cI.j)(ff, new Error("the join's net session was lost to an event overflow"))
      }(ed, ff, tf))
    }

    function Ds(ff, tf, If) {
      const bf = ff.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      bf.frames += If, bf.acks++, bf.mask |= tf;
      const ef = function(ff, tf, If) {
        if (0 === (ff & pI.A.NetSession)) return "none";
        const bf = null !== tf.rejoinedAt && If - tf.rejoinedAt < UL;
        return null === tf.rejoin || bf ? "fail" : "rejoin"
      }(tf, ff, performance.now());
      "none" !== ef && queueMicrotask((() => {
        if (sd !== ff) return;
        const tf = "rejoin" === ef && bs();
        bf.outcome = tf ? "rejoined" : "failed", Us(function(ff, tf) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ff,
            automaticallyReconnect: tf,
            requiresRefresh: !1
          }
        }(null !== ff.rejoin, tf), ff.rejoin, tf), fs(), tf && (Jd = performance.now())
      }))
    }

    function zs() {
      Oc && function(ff, tf) {
        let {
          mesh: If,
          worldgen: bf,
          modelPool: ef
        } = ff;
        "landingPage" === tf ? (null === If || void 0 === If || If.stopWorkers(), null === bf || void 0 === bf || bf.stopWorker(), null === ef || void 0 === ef || ef.stopWorkers()) : ((0, Ot.f)(tf) || "inGame" === tf) && (null === If || void 0 === If || If.restartWorkers(), null === ef || void 0 === ef || ef.startWorkers())
      }({
        mesh: ua,
        worldgen: ca,
        modelPool: Oa
      }, Ot.c.get("gameState"))
    }

    function us(ff) {
      kc = ff, Kc && Xs(Kc, ff), Ls()
    }

    function Xs(ff, tf) {
      ff.style.visibility = tf ? "visible" : "hidden"
    }

    function os(ff) {
      var tf;
      const If = ff.roomName,
        bf = null !== (tf = ff.joinOptions.lobbyName) && void 0 !== tf ? tf : null;
      return () => {
        Wc(If, bf)
      }
    }

    function Cs() {
      return If.e(148).then((() => If(54210))).then((ff => {
        let {
          invalidateGuestTrafficCode: tf
        } = ff;
        return tf()
      })).catch((ff => {
        console.warn(`${UE} the cached traffic code could not be dropped`, ff)
      }))
    }

    function ws(ff, tf, If) {
      var ef, Lf, nf;
      let Ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Yc) return;
      if ((null === (ef = sd) || void 0 === ef ? void 0 : ef.conn) !== ff) return void(null !== ed && Yd.set(ff, {
        code: tf,
        reason: If
      }));
      lD("lost");
      const af = (null === (Lf = uc) || void 0 === Lf ? void 0 : Lf.conn) !== ff,
        {
          rejoin: df,
          game: sf,
          joinedAt: Df
        } = sd;
      ds(), ms();
      const zf = (0, ct.f)(tf, (0, TL.h)(ff));
      if (console.info(`${UE} the game's connection closed with code ${tf} (${null!==(nf=zf.name)&&void 0!==nf?nf:"unrecognised"})`), tf === bf.c.gameOrPluginKick.code || Ef || (0, Pb.reportDisconnect)(zf, HE, {
          closeReason: If,
          sinceJoinedMs: performance.now() - Df,
          game: sf
        }), zf.requiresRefresh) {
        const ff = "outdatedVersion" === zf.name,
          If = new Error(`the game's connection closed with code ${tf}`),
          bf = () => null === sd && null === ed;
        return void Cz({
          site: Pb.JOIN_SITE,
          error: If,
          outdated: ff
        }, (() => {
          bf() && Us(zf, null, !1)
        }), {
          stillWanted: bf
        })
      }
      const uf = zf.canReconnect ? df : null,
        Xf = null !== uf && (zf.automaticallyReconnect || af && Uc && "inactivity" === zf.name) && bs(tf);
      Us(zf, uf, Xf)
    }

    function Us(ff, tf, If) {
      var ef;
      let Lf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Qc) return;
      fn.e.unwantedLeave(If && null !== tf && 0 === ld.size), null === (ef = Kd) || void 0 === ef || ef.abort();
      const nf = new AbortController;
      Kd = nf;
      const Ef = null === tf ? null : () => {
        nf.signal.aborted || (nf.abort(), tf())
      };
      if (If && null !== Ef) {
        const tf = ff.code === bf.c.roomOutOfMemory.code;
        Od = performance.now(), tf && (kd = Od);
        const If = new RI.d(wb.e, (() => {
          Od = performance.now(), tf && (kd = Od), Ef()
        }));
        nf.signal.addEventListener("abort", (() => {
          If.stop()
        }))
      }
      const af = {
        code: ff.code,
        name: ff.name,
        reason: ff.reason,
        reasonKey: Lf.reasonKey,
        reconnect: Ef,
        reconnecting: If,
        requiresRefresh: ff.requiresRefresh,
        canPlayAgain: Lf.canPlayAgain
      };
      if (ld.size > 0)
        for (const bf of [...ld]) try {
          bf(af)
        } catch (df) {
          console.error(`${UE} an unwanted-leave listener threw`, df)
        } else ht((0, Rt.h)(ff, null !== Ef, If), nf.signal).then((tf => {
          tf && (null !== Ef ? Ef() : ff.requiresRefresh && (0, Tt.d)())
        }))
    }
    const rs = {
      attachSocket: ff => Qs(ff),
      onConnection: ff => (Ad.add(ff), () => {
        Ad.delete(ff)
      }),
      sendRaw: (ff, tf) => {
        const If = aa;
        return null !== If && If.conn === ff && xD(If, tf)
      },
      leaveRoom: as,
      closeSocket: ff => {
        var tf;
        (null === (tf = aa) || void 0 === tf ? void 0 : tf.conn) === ff && Ys()
      },
      flushNet: As
    };

    function Ts(ff) {
      var tf;
      let {
        aux: If,
        payload: bf
      } = ff;
      null === (tf = WE) || void 0 === tf || tf.queueOptions(If, bf)
    }

    function Os(ff, tf) {
      Ts(function(ff, tf) {
        return Tn = ff ? {
          preventMovement: tf
        } : null, ff ? On(tf) : {
          aux: gI.bc.AdEnd,
          payload: rn
        }
      }(ff, tf))
    }

    function ks(ff) {
      var tf;
      Ha = ff, null === (tf = WE) || void 0 === tf || tf.setUiPrefs(ff)
    }

    function Ks(ff, tf) {
      FE.setMaster(ff, tf)
    }

    function ls(ff) {
      var tf;
      fd = ff, null === (tf = WE) || void 0 === tf || tf.setEnvPrefs(ff)
    }

    function Bs(ff) {
      var tf;
      td = ff, null === (tf = WE) || void 0 === tf || tf.setLookPrefs(ff)
    }

    function Qs(ff) {
      var tf;
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ff.url).origin,
        bf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ff.readyState === WebSocket.CLOSING || ff.readyState === WebSocket.CLOSED) return console.warn(`${UE} a closing or closed socket can't be attached`), null;
      const ef = WE;
      if (!ef || ef.isStopped) return console.warn(`${UE} no core is running to attach a socket to`), ff.close(), null;
      if (null === (0, ft.i)()) return console.warn(`${UE} the game has not started to attach a socket to`), ff.close(), null;
      if (Pa > gI.B) return console.warn(`${UE} this core has attached all the sockets it can; reload to play on`), ff.close(), null;
      if (qa && !xa && (TD(ef, !1, "all"), ef.isStopped || Yc)) return ff.close(), null;
      Ys();
      const Lf = Pa++;
      if (!xs(ef, "open", Lf, bf ? gI._b.Resume : 0)) return ff.close(), null;
      bf || bI.d.reset(), Td = null === ed ? null : {
        join: ed,
        conn: Lf,
        activated: !1
      }, ff.binaryType = "arraybuffer";
      const nf = new Qb((() => {
          ! function(ff, tf) {
            if (aa !== tf || ff.isStopped || null === Rs(tf, QE)) return;
            tf.detach(), aa = null, Vs(ff, tf, QE, "", !0), tf.ws.close()
          }(ef, Ef)
        })),
        Ef = {
          ws: ff,
          conn: Lf,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: bf,
          token: null,
          detach: () => {
            nf.dispose(), ff.removeEventListener("message", af), ff.removeEventListener("open", df), ff.removeEventListener("close", sf)
          }
        },
        af = ff => {
          if (ff.data instanceof ArrayBuffer) {
            var tf;
            const If = new Uint8Array(ff.data);
            nf.heard(), Ef.token = null !== (tf = (0, Yb.b)(If)) && void 0 !== tf ? tf : Ef.token,
              function(ff, tf, If) {
                dz(ff, (() => {
                  ff.rings.net.writeFrame(tf, If) || ff.crash(zb.y, `a socket frame of ${If.byteLength} bytes did not fit the net-in ring`)
                }));
                const bf = ff.rings.net.cursor >= BE;
                !uz() && (bf || ff.netWrittenSinceFrame >= lE) && TD(ff, !1, document.hidden ? "all" : "budget");
                oz(ff)
              }(ef, Lf, If)
          }
        },
        df = () => {
          bf || (0, Xf.D)("wasm_socket_open", performance.now());
          for (const tf of Ef.pending.splice(0)) ff.send(tf);
          Ef.pendingBytes = 0
        },
        sf = ff => {
          if (aa === Ef && ef.rings.net.cursor > 0 && TD(ef, !1, "all"), aa === Ef) {
            if (Ef.detach(), aa = null, Vs(ef, Ef, ff.code, ff.reason) || Ss(ef, Ef)) return;
            xs(ef, "close", Lf), Ps(Lf, Ef.left), ws(Lf, ff.code, ff.reason)
          }
        };
      return ff.addEventListener("message", af), ff.addEventListener("open", df), ff.addEventListener("close", sf), aa = Ef, null === (tf = (0, ft.i)()) || void 0 === tf || tf.socketAttached(Lf), (0, zf.t)({
        websocketUrl: If
      }), Lf
    }

    function Ys() {
      const ff = aa;
      if (!ff) return;
      const tf = WE,
        If = ff.resume;
      If && (As(), aa !== ff) || (aa = null, ff.detach(), ff.ws.close(), null !== tf && (Ss(tf, ff) || If && Vs(tf, ff, YE)) || (null !== tf && xs(tf, "close", ff.conn), Ps(ff.conn, ff.left)))
    }

    function As() {
      const ff = WE;
      null !== ff && !ff.isStopped && !Yc && !xa && ff.rings.net.cursor > 0 && TD(ff, !1, "all")
    }

    function Ss(ff, tf) {
      var If;
      if (!tf.resume) return !1;
      const bf = Dd;
      return null !== bf && null !== tf.token && "" !== tf.token && (bf.pendingHold = {
        conn: tf.conn,
        token: `${bf.roomId}:${tf.token}`
      }), xs(ff, "close", tf.conn), null === (If = (0, ft.i)()) || void 0 === If || If.socketDetached(tf.conn), !0
    }

    function Vs(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Lf = Rs(tf, If);
      if (null === Lf) return !1;
      const {
        held: nf,
        token: Ef,
        game: af,
        joinedAt: df
      } = Lf;
      if (!xs(ff, "close", tf.conn, gI.J.Held)) return !0;
      console.warn(`${UE} the game's connection ${ef?"went silent":`dropped with code ${If}`}, holding it`);
      const sf = {
        closeReason: bf,
        sinceJoinedMs: performance.now() - df,
        game: af
      };
      return (0, Pb.reportDisconnect)((0, ct.f)(If), HE, sf, ef ? "silent" : void 0), nf.heldConn = tf.conn, nf.dropCode = If, nf.pendingHold = {
        conn: tf.conn,
        token: `${nf.roomId}:${Ef}`
      }, xa || TD(ff, !1, "all"), !0
    }

    function Rs(ff, tf) {
      const If = Dd,
        ef = sd,
        Lf = ff.token;
      return null === If || null === ef || Yc || ff.left || ef.conn !== ff.conn || null === Lf || "" === Lf ? null : (0, bf.e)(tf) && If.resume.canHoldSeat() ? {
        held: If,
        token: Lf,
        game: ef.game,
        joinedAt: ef.joinedAt
      } : null
    }

    function Ps(ff, tf) {
      var If;
      null === (If = (0, ft.i)()) || void 0 === If || If.closeGame(ff), (0, Jn.d)().close(ff), tf || (0, zf.t)({
        websocketUrl: null
      })
    }

    function ys() {
      const ff = Ud;
      if (null === ff) return;
      const tf = (0, ft.i)();
      Yc || null === tf || tf.rV(ff) ? Ud = null : performance.now() - ga.pause >= jE && (ga.pause = performance.now(), console.warn(`${UE} the cmd ring had no room for SetPaused(${ff}): written before the next frame`))
    }

    function ms() {
      const ff = Dd;
      Dd = null, null === ff || void 0 === ff || ff.resume.dispose()
    }

    function hs(ff, tf) {
      var If, bf;
      const {
        heldConn: ef
      } = ff, Lf = ff.resume.resumingConn;
      ff.heldConn = 0, ff.pendingHold = null, Dd === ff && (Dd = null), "left" === tf ? ff.resume.leave() : ff.resume.dispose(), 0 === wd || (null === (If = aa) || void 0 === If ? void 0 : If.conn) !== wd || "left" === tf && (null === (bf = Id) || void 0 === bf ? void 0 : bf.conn) === wd || Zs(wd), "gaveUp" === tf && 0 !== Lf && Zs(Lf), 0 !== ef && "refused" !== tf && (console.info(`${UE} the game held through its drop ${"left"===tf?"was left":"is given up"}`), null === WE || WE.isStopped || xs(WE, "close", ef), Ps(ef, !1))
    }

    function vs(ff, tf) {
      const If = tf.indexOf(":");
      return {
        roomId: If < 0 ? ff.roomId : tf.slice(0, If),
        roomToken: tf.slice(If + 1)
      }
    }

    function Ns(ff) {
      (0, wf.logClientMeasurement)("join_preload", ff, {
        client: "wasm"
      })
    }

    function Gs(ff) {
      var tf;
      zd = ff;
      const If = ff.replayOffer && Cd !== ff.conn;
      od = If ? ff.conn : 0, ud = If || Xd.has(ff.conn) ? 0 : ff.conn, vf.admitted(), ff.conn === wd && (wd = 0);
      const bf = Dd;
      null !== bf && (null === (tf = sd) || void 0 === tf ? void 0 : tf.conn) === ff.conn && bf.resume.onInitialInfo(ff)
    }

    function Zs(ff) {
      var tf;
      const If = aa;
      (null === If || void 0 === If ? void 0 : If.conn) === ff && (If.left = !0, null === (tf = (0, ft.i)()) || void 0 === tf || tf.socketLeft(), (0, zf.t)({
        websocketUrl: null
      }), as(ff) ? setTimeout((() => {
        aa === If && Ys()
      }), Dt.g) : Ys())
    }

    function xs(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ef = !1;
      return dz(ff, (() => {
        const {
          net: Lf
        } = ff.rings;
        ef = "open" === tf ? Lf.writeOpen(If, bf) : Lf.writeClose(If, bf), ef || ff.crash(zb.y, `a socket ${tf} did not fit the net-in ring`)
      })), ef
    }

    function is(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ef = "noContext" === tf ? "noContext" : "blockedAfterLoss" === tf ? "graphicsLost" : ff;
      (0, Pb.showUnsupported)(ef, "unsupported", If, {
        ...bf,
        decline: tf
      })
    }
    const Ms = 1500;

    function Ws(ff) {
      return (0, cb.z)(ff) && (0, cb.B)(ff)
    }
    const qs = "wasmNoContextWaited";

    function gs(ff, tf) {
      const If = (0, cb.B)(ff),
        bf = If ? (0, cb.Ab)() : "",
        ef = tf || (0, cb.pb)(bf) ? "blockedAfterLoss" : If ? "noContext" : "unsupported",
        Lf = `No WebGPU or WebGL2, and WebGL1 lacks ${ff.missing.join(", ")}`;
      return {
        decline: ef,
        detail: "" === bf ? Lf : `${Lf}; ${bf}`,
        details: {
          missing: ff.missing.join(",")
        },
        retries: "unsupported" !== ef && Oc
      }
    }
    const ps = "; again after a reload";

    function Fs() {
      try {
        MD()
      } catch (ff) {
        console.warn(`${UE} stopping before the reload threw`, ff)
      }
    }

    function Hs(ff) {
      console.warn(`${UE} ${ff}: reloading once more onto the wasm client`), (0, un.z)(), (0, Pb.flushCrashReports)(Tt.b).then(Tt.d, Tt.d)
    }

    function fD() {
      return Oc && "address" !== fI.n.reason
    }

    function tD(ff, tf, If, bf) {
      return yd(ff, tf, If, bf)
    }

    function ID() {
      null === vd || null === WE || WE.isStopped || Yc || null !== Ka || null === hE || (Ka = vd(hE, LD, nD().follow))
    }

    function bD() {
      var ff, tf, If;
      return null !== (ff = null === (tf = gE) || void 0 === tf || null === (If = tf.textures) || void 0 === If ? void 0 : If.files()) && void 0 !== ff ? ff : null
    }

    function eD(ff) {
      nD().follow((tf => {
        null !== tf && Promise.all([Promise.all([If.e(265), If.e(60)]).then((() => If(54267))), (0, un.ab)()]).then((ff => {
          let [{
            followPagePackFiles: If
          }, bf] = ff;
          const ef = null === bf || (0, cb.z)(bf) ? "webgl" : bf.backend;
          If(tf, HL.d, ef, (ff => {
            HL.d.setPageFiles(ff)
          }), LD)
        }), (tf => {
          console.warn(`${UE} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, tf), ff()
        }))
      }))
    }

    function LD(ff, tf) {
      console.warn(`${UE} ${ff}`, tf)
    }

    function nD() {
      return qE ??= new Rn({
        load: ff => Promise.all([If.e(265), If.e(76)]).then((() => If(54270))).then((tf => {
          let {
            startPageTexturePackFeed: If
          } = tf;
          return If(LD, ff)
        })),
        store: xf.h,
        Vs: ff => {
          ea.then((() => {
            (0, Pb.reportTexturePackFeedLoadFailure)(ff, HE)
          }))
        }
      }), qE
    }
    const ED = ff => nD().follow(ff);

    function aD() {
      return nD().loaded()
    }
    const dD = function(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          ef = 0;
        return async function(Lf, nf) {
          let Ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const af = ++ef,
            df = bf() + tf,
            sf = await
          function(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((bf => {
              const ef = setTimeout((() => {
                bf(null), ff.then((ff => {
                  null !== ff && (ff.joinedWithout(), If(ff))
                }))
              }), tf);
              ff.then((ff => {
                clearTimeout(ef), bf(ff)
              }))
            }))
          }(ff(Lf), tf, (ff => {
            af === ef && Ef() && nf(ff, bf() + tf).catch((ff => {
              If("the texture pack step after the join failed", ff)
            }))
          }));
          return null === sf ? null : nf(sf, df)
        }
      }((ff => (0, Gt.l)(ff) ? nD().request() : nD().forJoin()), jn.c, LD),
      cD = function(ff, tf) {
        let If = !1;
        return {
          setGamePackConfirm: ff => {
            If = null !== ff, tf(ff)
          },
          packStep: (tf, bf, ef) => ff(tf, bf, (() => If && ef()))
        }
      }(dD, (ff => {
        nD().setGamePackConfirm(ff)
      }));

    function sD(ff) {
      cD.setGamePackConfirm(ff)
    }

    function DD() {
      if (Yc || null !== Md || null === Nd || null === xd) return;
      const {
        backend: ff,
        canvas: tf,
        fallbackReason: If,
        adapterVendor: bf
      } = xd, ef = Nd;
      Nd = null;
      try {
        Md = ef({
          backend: ff,
          canvas: tf,
          fallbackReason: If,
          adapterVendor: bf,
          joinedGame: () => Yc ? null : Id,
          canSend: () => !Yc && null !== Id && Id.conn === ud,
          inGame: uD,
          shaderPackReach: () => {
            var ff, tf;
            return null !== (ff = null === (tf = Aa) || void 0 === tf ? void 0 : tf.reachInJoinedGame()) && void 0 !== ff ? ff : null
          },
          PB: () => la,
          msaa: () => Zd > 1,
          writeCmd: (ff, tf, If) => null !== hE && hE(ff, tf, If),
          takeFailedMeshJobs: () => {
            var ff, tf;
            return null !== (ff = null === (tf = ua) || void 0 === tf ? void 0 : tf.takeFailedMeshJobs()) && void 0 !== ff ? ff : 0
          },
          readLoadCounts: ff => {
            var tf, If;
            return null !== (tf = null === (If = WE) || void 0 === If ? void 0 : If.readLoadCounts(ff)) && void 0 !== tf && tf
          },
          mainStalled: (ff, tf, If, bf) => {
            (0, Pb.reportMainStall)(ff, tf, If, bf, HE)
          },
          ZY: ff => {
            var tf, If, bf;
            return null !== (tf = null === (If = Rd) || void 0 === If || null === (bf = If.ZY) || void 0 === bf ? void 0 : bf.call(If, ff)) && void 0 !== tf ? tf : -1
          }
        })
      } catch (Lf) {
        console.error(`${UE} the frame telemetry didn't start`, Lf)
      }
    }

    function zD(ff, tf) {
      try {
        var If, bf, ef;
        const Lf = Sd && null !== (If = null === (bf = WE) || void 0 === bf || null === (ef = bf.lastHeader) || void 0 === ef ? void 0 : ef.renderPending) && void 0 !== If ? If : 0;
        (0, He.g)(tf, ff, uD() && !(null !== Tn), Lf)
      } catch (Lf) {
        (0, He.y)(), console.error(`${UE} the quality steps stopped`, Lf)
      }
    }

    function uD() {
      return null !== Id && uc === Id && !Yc
    }

    function XD(ff) {
      const tf = Md;
      Md = null;
      try {
        null === tf || void 0 === tf || tf.stop()
      } catch {}
      console.error(`${UE} the frame telemetry threw: it stops`, ff)
    }

    function oD(ff) {
      var tf, If, bf, ef;
      if ((0, Jn.d)().fire(ff), "message" === ff.type) {
        if (Ma++, ff.Xn === gI.Lc.ERROR && null !== ed) {
          var Lf;
          const {
            text: tf,
            dropsCache: If
          } = (0, ct.l)((new TextDecoder).decode(ff.payload));
          Bd ||= If, (null === (Lf = Td) || void 0 === Lf ? void 0 : Lf.conn) === ff.conn && (Qd = tf)
        } else if (ff.Xn === pI.Ic.ResumeComplete) {
          var nf;
          Cd = ff.conn, ff.conn === od && (od = 0, ud = Xd.has(ff.conn) ? 0 : ff.conn), null === (nf = Dd) || void 0 === nf || nf.resume.onResumeComplete(ff.conn)
        }
        return
      }
      ff.phase === gI.M.Left ? Wa = ff.conn : ff.phase === gI.M.Activated && (null === (tf = Td) || void 0 === tf ? void 0 : tf.conn) === ff.conn ? Td.activated = !0 : ff.phase === gI.M.Resumed ? function(ff) {
        var tf, If;
        wd = ff;
        const bf = Dd;
        if (null === bf || 0 === bf.heldConn || (null === (tf = aa) || void 0 === tf ? void 0 : tf.conn) !== ff || !aa.resume || null === sd) return;
        console.info(`${UE} the game resumed on conn ${ff}, waiting for its InitialInfo`);
        const ef = bf.heldConn;
        bf.heldConn = 0, aa.resume = !1, sd.conn = ff, (null === (If = dd) || void 0 === If ? void 0 : If.conn) === ef && (dd = {
          conn: ff,
          info: dd.info
        }), bI.d.apply({
          shopInfo: null,
          _shopVersion: Zt.d
        })
      }(ff.conn) : ff.phase === gI.M.Held ? function(ff) {
        var tf;
        const If = Dd,
          bf = null !== (tf = null === If || void 0 === If ? void 0 : If.pendingHold) && void 0 !== tf ? tf : null;
        if (null !== If && null !== bf && bf.conn === ff) return If.pendingHold = null, If.heldConn = ff, wd = 0, console.warn(`${UE} the core holds the game, reconnecting`), void If.resume.onDropped(bf.token);
        if (ff === wd) {
          wd = 0;
          const tf = WE;
          null === tf || tf.isStopped || (console.info(`${UE} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), xs(tf, "close", ff))
        }
      }(ff.conn) : ff.phase === gI.M.Closed && (null === (If = Dd) || void 0 === If || null === (bf = If.pendingHold) || void 0 === bf ? void 0 : bf.conn) === ff.conn && (Dd.heldConn === ff.conn ? function(ff) {
        const tf = ff.heldConn,
          If = ff.dropCode;
        hs(ff, "refused"), console.info(`${UE} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Ps(tf, !1), ws(tf, If, "", !0)
        }))
      }(Dd) : Dd.pendingHold = null), ff.phase !== gI.M.Held && ff.phase !== gI.M.Left && ff.phase !== gI.M.Closed || (Xd.add(ff.conn), ff.conn === ud && (ud = 0));
      const Ef = Object.keys(gI.M).find((tf => gI.M[tf] === ff.phase)),
        af = 0 === ff.code ? "" : ` (code ${ff.code})`;
      console.info(`${UE} conn ${ff.conn}: ${null!==Ef&&void 0!==Ef?Ef:ff.phase}${af}, ${Ma} raw messages so far`), (null === (ef = Id) || void 0 === ef ? void 0 : ef.conn) !== ff.conn || ff.phase !== gI.M.Left && ff.phase !== gI.M.Closed || Es(null), Ed !== ff.conn || ff.phase !== gI.M.Left && ff.phase !== gI.M.Closed || (Ed = null, null === Id && null === ed && fn.e.setGame(void 0));
      for (const sf of [...Ad]) try {
        sf(ff.conn, ff.phase, ff.code)
      } catch (df) {
        (0, FI.m)(df, `${UE} a connection listener threw`)
      }
    }
    const CD = 9e4,
      wD = 1e3;

    function UD() {
      (0, un.z)(), Tc.forget(), null === Id && null === ed || (0, pb.f)(), queueMicrotask((() => {
        Fs(), (0, Pb.flushCrashReports)(Tt.b).then(Tt.d, Tt.d)
      }))
    }

    function JD() {
      const ff = WE;
      null === ff || ff.isStopped || null === aa || xa || !ff.hasPendingCommands() || TD(ff, !1, "budget")
    }

    function rD(ff) {
      var tf;
      const If = Id;
      ff.persisted || null === If || (null === (tf = aa) || void 0 === tf ? void 0 : tf.conn) !== If.conn || aa.left || If.leave()
    }

    function TD(ff, tf, bf) {
      let ef = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const nf = xa;
      xa = !0;
      try {
        const Ef = ff.rings.net.cursor >= BE;
        Ef && "all" !== bf && !document.hidden && HD("backlog", `a shown tab's net-in is ${ff.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ff, tf, bf, ef, Lf, nf) {
          var Ef, af, df, sf, Df;
          if (Yc) return !1;
          const zf = performance.now();
          if (dz(ff, kD), Yc || ff.isStopped) return !1;
          GD() && ja("modelsIn");
          ys(), ya = performance.now();
          const uf = ya;
          Wa = null, qa = !1, (0, Hf.F)(), null === (Ef = Ja) || void 0 === Ef || Ef.beforeFrame(), zL(ya, ff), (0, Hf.x)(ya, KD), Za = !0;
          const of = tf && ND();
          let wf;
          try {
            wf = ff.frame(ya, of, bf)
          } finally {
            Za = !1
          }
          if (!wf) return !1;
          const Uf = ff.lastFrameKind;
          null === (af = qd) || void 0 === af || af.frame(ff, Uf, {
            enteredMs: zf,
            coreStartMs: uf,
            raf: Lf,
            nested: nf,
            skippedAnimationFrames: ia
          }), nf || (ia = 0);
          Gd.observe(null !== (df = null === (sf = ff.lastHeader) || void 0 === sf ? void 0 : sf.chunksCancelled) && void 0 !== df ? df : 0);
          const Jf = (0, TI.d)(Uf);
          (function(ff) {
            null !== xn && xn.afterFrame(performance.now(), ff)
          })(Jf), null === (Df = gd) || void 0 === Df || Df.frame(ff, ya), tf && (Cc = Jf);
          Jf && ((0, oI.d)(ya), dc.frame(ya), Jc.end());
          if (null !== Md) try {
            Md.frameRan(ff, ya, performance.now(), Uf)
          } catch (Tf) {
            XD(Tf)
          }
          "drawn" === Uf && vD() && function() {
            for (const ff of [...sn]) ff()
          }();
          ff.forEachNetOut(ZD);
          const rf = aa;
          null !== Wa && (null === rf || void 0 === rf ? void 0 : rf.conn) === Wa && xD(rf, Dt.l);
          hD(ff), Xc.watching && function(ff) {
            const tf = Xc.frame(uc, ff.headerWord(pI.K.LoadSteps));
            if (null === tf) return;
            setTimeout((() => {
              Id === tf && uc !== tf && (0, Xf.s)()
            }), 0)
          }(ff);
          (function(ff) {
            const tf = 0 !== (ff.headerWord(pI.K.LoadSteps) & pI._.JoinPreload);
            tf !== nd && (nd = tf, (0, Pb.setCrashAdPreload)(tf), (0, Gb.Q)())
          })(ff), tf && (! function(ff) {
            var tf, bf, ef, Lf, nf;
            if (null === Id || !ND()) return;
            const Ef = ff.headerWord(pI.K.LoadSteps);
            null === ac || uc === Id && !ac.frame(ya, 0 !== (Ef & pI.$.TerrainDrawn)) || (ac = null);
            if (0 === (Ef & pI._.PlayerBound)) return;
            const af = ff.lastHeader,
              df = !Sd || 0 === (null === af || void 0 === af ? void 0 : af.renderPending);
            !Ic && df && (Ic = !0, performance.mark(KE));
            if (uc === Id) return;
            const sf = null !== (tf = null === af || void 0 === af ? void 0 : af.firstView) && void 0 !== tf ? tf : gI.eb.NotYet;
            if (Sd && sf === gI.eb.NotYet) return void(0, be.j)();
            if (tc && (!0 !== (null === (bf = (0, ft.i)()) || void 0 === bf ? void 0 : bf.isSessionLive) || !df)) return;
            var Df;
            uc = Id, Jc.shown(), Sd && null !== sd && (0, rL.c)(sd.game, null !== (Df = ff.firstViewTerrainCodes()) && void 0 !== Df ? Df : []);
            const zf = Id;
            if (setTimeout((() => {
                if (Id === zf) {
                  const ff = performance.now();
                  (0, be.h)((() => {
                    Id === zf && (0, Xf.q)(ff)
                  }))
                }
              }), 0), null === (ef = Aa) || void 0 === ef || ef.playable(), function() {
                clearTimeout(Ea), Ea = setTimeout((() => {
                  uD() && Dz((ff => {
                    let {
                      prefetchWorldgenWorker: tf
                    } = ff;
                    tf()
                  }))
                }), yE)
              }(), jI(zf, zz), tc) return;
            tc = !0, cc.done(), dc.shown(), performance.mark(kn.c), null === (Lf = gd) || void 0 === Lf || Lf.view(), (0, Oe.n)("render") && Promise.all([If.e(104), If.e(64)]).then((() => If(6797))).then((ff => {
              let {
                renderDebugPlayable: tf
              } = ff;
              tf()
            }), (ff => {
              console.warn("The render debug topic didn't load", ff)
            }));
            const uf = Math.round(performance.now()),
              of = ff.readViewQueuedPrograms();
            null !== of && (0, Xf.D)("wasm_view_links", uf, (0, Cf.Kb)(of));
            const wf = null === Ec || null === Lc ? 0 : Math.max(0, Lc - Ec),
              Uf = null === Ec ? null : Math.max(0, uf - Ec),
              Jf = Sd ? ff.readFirstViewWait(wf, null !== Uf && void 0 !== Uf ? Uf : 0) : null;
            null !== Jf && (0, Xf.C)(Jf);
            let rf = null;
            if (Sd && sf !== gI.eb.Drawn) {
              const tf = sf === gI.eb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: If
                } = PD(ff);
              if (console.warn(`${UE} playable at ${uf} ms on the first view's ${tf} backstop, ${If}: it wasn't drawn whole in time`), rf = {
                  backstop: tf,
                  cause: If
                }, (0, Xf.D)("wasm_view_backstop", uf, `${tf}:${If}`), "long" === tf) {
                var Tf, Of;
                const tf = null !== (Tf = null === (Of = sd) || void 0 === Of ? void 0 : Of.game) && void 0 !== Tf ? Tf : "";
                ac = new Fb.e((() => {
                  const {
                    cause: If,
                    census: bf
                  } = PD(ff);
                  (0, Pb.reportFirstViewNoTerrain)(tf, If, bf, HE), (0, Ht.q)("noTerrain")
                }))
              }
            } else console.info(`${UE} playable at ${uf} ms${Sd?"":" (no renderer)"}`);
            null === (nf = qd) || void 0 === nf || nf.playable({
              at: uf,
              sinceBoundMs: Uf,
              rendererBound: Sd,
              shownBy: rf
            }), setTimeout(hd, 0), (0, EI.e)().catch((ff => {
              console.error(`${UE} item sprites didn't load, so item particles show the missing texture`, ff)
            })), ZL.b.warm()
          }(ff), Jf && null !== Id && 0 !== (ff.headerWord(pI.K.LoadSteps) & pI.$.MeshLanded) && (oc = Id), (0, xL.j)(null !== Id && oc === Id && uc !== Id), (0, xL.m)(null !== Id));
          (0, zb.U)(ff, {
            worldgen: ca,
            mesh: ua
          }),
          function(ff) {
            ff.forEachEvent(XL);
            for (const tf of uL) try {
              (0, aL.b)(tf)
            } catch (Tf) {
              if ((0, FI.h)(Tf)) {
                ff.crashOn(zb.l, Tf);
                break
              }
              console.error(`${cL} an input action listener threw`, Tf)
            }
            uL.length = 0
          }(ff), ef && (0, rI.b)();
          return !ff.isStopped
        }(ff, tf, "all" === bf || Ef, ef, "animationFrame" === Lf && !nf, nf)
      } finally {
        xa = nf, nf || (ha = performance.now(), Ls())
      }
    }

    function OD(ff) {
      console.error(`${UE} a frame-start listener threw`, ff)
    }

    function kD() {
      var ff, tf, If, bf;
      null === (ff = Ta) || void 0 === ff || ff.drain(hE, vE), null === (tf = Ba) || void 0 === tf || tf.drain(hE), null === (If = Qa) || void 0 === If || If.drain(performance.now()), md(hE), null === (bf = Ka) || void 0 === bf || bf.drain()
    }

    function KD(ff) {
      console.error(`${UE} a before-frame listener threw`, ff)
    }

    function lD(ff) {
      var tf, If;
      const bf = WE;
      if (null === bf) return;
      if (YD()) return void dc.shown();
      const ef = dc.end(ff, performance.now());
      if (null === ef) return;
      const {
        cause: Lf,
        census: nf,
        loadSteps: Ef
      } = PD(bf), af = {
        cause: Lf,
        bound: 0 !== (Ef & pI._.PlayerBound),
        preload: 0 !== (Ef & pI._.JoinPreload),
        startupLoaded: ND(),
        renderPending: null !== (tf = null === (If = bf.lastHeader) || void 0 === If ? void 0 : If.renderPending) && void 0 !== tf ? tf : 0,
        wait: bf.readFirstViewWait(0, 0),
        canvasEmpty: null !== xd && (0, Hb.e)(xd.element, xd.canvas)
      };
      af.bound && null === af.wait && console.warn(`${UE} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Pb.reportFirstViewUnshown)(zc, ef, af, nf, HE), "hidden" !== ff && "pagehide" !== ff || (0, Pb.flushCrashReports)(Tt.b)
    }

    function BD() {
      document.hidden ? (Uc = !0, lD("hidden")) : dc.pageShown(performance.now())
    }

    function QD() {
      lD(document.hidden ? "hidden" : "pagehide")
    }

    function YD() {
      var ff;
      return !0 === (null === (ff = WE) || void 0 === ff ? void 0 : ff.isStopped) || Yc || (0, un.f)()
    }

    function AD() {
      var ff, tf, If;
      return null !== (ff = null !== (tf = null === (If = sd) || void 0 === If ? void 0 : If.game) && void 0 !== tf ? tf : Ld) && void 0 !== ff ? ff : ""
    }

    function SD() {
      sc || (sc = !0, cc.start(performance.now(), document.hidden, ta && null !== WE ? "core_ready" : "boot") && (Dc = !0, document.addEventListener("visibilitychange", jD), window.addEventListener("pagehide", RD), Oc && (af.f.subscribe("leftPlayPage", (() => {
        VD("left")
      })), af.f.subscribe("joinFailed", (() => {
        cc.done()
      }))), (0, Pb.warmCrashCounts)()))
    }

    function VD(ff) {
      var tf, If;
      if (YD() || "left" !== ff && Oc && !(0, Xb.d)(window.location.pathname)) return void cc.done();
      const bf = performance.now(),
        ef = cc.end(ff, bf);
      if (null === ef) return;
      const Lf = null !== (tf = null === (If = (0, Df.e)()) || void 0 === If ? void 0 : If.endedAt) && void 0 !== tf ? tf : null,
        nf = (0, Df.i)() ? "showing" : null !== Lf && Lf >= bf - ef.waitedMs ? "shown" : "none";
      (0, Pb.reportBootUnshown)(AD(), ef, {
        matchmaking: (0, LI.c)(),
        pack: (0, of.e)(),
        videoAd: nf
      }, HE), "hidden" !== ff && "pagehide" !== ff || (0, Pb.flushCrashReports)(Tt.b)
    }

    function jD() {
      document.hidden ? VD("hidden") : cc.pageShown(performance.now())
    }

    function RD() {
      VD(document.hidden ? "hidden" : "pagehide")
    }

    function PD(ff) {
      const tf = (0, ft.i)(),
        If = (0, ft.u)(),
        bf = null === tf || null === If ? null : If.readDrawCensus(tf.api),
        ef = ff.headerWord(pI.K.LoadSteps);
      return {
        cause: (0, Fb.i)(ef, bf),
        census: bf,
        loadSteps: ef
      }
    }
    const yD = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function mD(ff) {
      return Object.entries(yD).filter((tf => {
        let [If] = tf;
        return 0 !== (ff & pI.$[If])
      })).map((ff => {
        let [, tf] = ff;
        return tf
      }))
    }

    function hD(ff) {
      var tf;
      if (tc) return void
      function(ff) {
        var tf;
        const If = !0 === (null === (tf = Td) || void 0 === tf ? void 0 : tf.activated) ? Td.join : null,
          bf = ec.take(ff.headerWord(pI.K.LoadSteps), {
            activated: If,
            joining: ed,
            joined: null !== Id
          });
        if (0 === bf) return;
        const ef = performance.now();
        for (const Lf of mD(bf))(0, Xf.z)(Lf, ef)
      }(ff);
      if (null === Lc && ND() && (Lc = performance.now()), null === Id || 0 === (ff.headerWord(pI.K.LoadSteps) & pI._.PlayerBound) ? Ec = null : Ec ??= performance.now(), null === ed && null === Id) return;
      null === Lc || nc || (nc = !0, (0, Xf.D)("wasm_startup_loaded", Lc));
      let If = 0;
      null !== Id ? If = -1 : !0 === (null === (tf = Td) || void 0 === tf ? void 0 : tf.activated) && (If = ~pI.$.TerrainDrawn);
      const bf = ff.headerWord(pI.K.LoadSteps) & If & ~bc;
      if (0 === bf) return;
      bc |= bf;
      const ef = performance.now();
      0 !== (bf & pI.$.PlayerChunk) && (cc.done(), dc.playerChunk(ef, document.hidden), zc = AD(), (0, Pb.warmCrashCounts)());
      for (const Lf of mD(bf))(0, Xf.D)(Lf, ef)
    }

    function vD() {
      return Sd && ND()
    }

    function ND() {
      return Ya && GD()
    }

    function GD() {
      return null === Ta || Ta.startupDone
    }

    function ZD(ff, tf) {
      const If = aa;
      (null === If || void 0 === If ? void 0 : If.conn) === ff ? xD(If, tf) : Fa++
    }

    function xD(ff, tf) {
      const {
        ws: If
      } = ff;
      return If.readyState === WebSocket.OPEN ? (If.send(tf), !0) : If.readyState === WebSocket.CONNECTING && ff.pendingBytes + tf.byteLength <= VE ? (ff.pending.push(tf.slice()), ff.pendingBytes += tf.byteLength, !0) : (Fa++, !1)
    }

    function iD() {
      return null !== Id && vD()
    }

    function MD() {
      var ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf, Uf;
      Yc = !0, wc.stop(), Jc.end(), (0, hn.endLookDebugTake)(), xn = null, ms(), (0, Hf.B)().unlockPointer(), (0, Hf.A)(null), null === (ff = ra) || void 0 === ff || ff(), ra = null, null === (tf = (0, ft.u)()) || void 0 === tf || tf.followCursorAim(null), (0, rI.B)(), (0, ft.f)(), FE.stop(), null === (If = Fd) || void 0 === If || If(), Fd = null, null === (bf = Hd) || void 0 === bf || bf(), Hd = null, null === (ef = fc) || void 0 === ef || ef(), fc = null, null === (Lf = Md) || void 0 === Lf || Lf.stop(), Md = null, null === (nf = Wd) || void 0 === nf || nf.stop(), Wd = null, (0, ee.l)(null), null === (Ef = da) || void 0 === Ef || Ef(), da = null, null === (af = ca) || void 0 === af || af.stop(), ca = null, null === (df = ua) || void 0 === df || df.stop(), ua = null, null !== (sf = gE) && void 0 !== sf && null !== (Df = sf.textures) && void 0 !== Df && Df.assets && (0, pL.h)(null), null === (zf = gE) || void 0 === zf || zf.stop(), gE = null, pE = null;
      const Jf = Xa;
      Xa = null, Jf && (Jf.stop(), Ez(Jf)), null === (uf = Ba) || void 0 === uf || uf.dispose(), Ba = null, null === (Xf = Qa) || void 0 === Xf || Xf.dispose(), Qa = null, Ta = null, null === (of = ka) || void 0 === of || of(), ka = null, null === (Cf = Ua) || void 0 === Cf || Cf(), Ua = null, null !== Ga && (clearTimeout(Ga), Ga = null), null === (wf = Ja) || void 0 === wf || wf.stop(), Ja = null, fs(), fn.e.release(), Ys();
      const rf = Ka;
      Ka = null;
      try {
        null === rf || void 0 === rf || rf.dispose()
      } catch (Tf) {
        console.warn(`${UE} the sky's images didn't release`, Tf)
      }(0, iL.f)(null), null === (Uf = iE) || void 0 === Uf || Uf.pagePreviews().endSession(null === (0, xt.n)())
    }

    function WD(ff) {
      if (!(0, pt.c)() || null !== Rc) return;
      let tf = null,
        If = null,
        bf = !1;
      const ef = {
        cancel: () => {
          var ff;
          bf = !0, null !== tf && (clearTimeout(tf), tf = null), null === (ff = If) || void 0 === ff || ff(), If = null, Rc === ef && (Rc = null)
        }
      };
      Rc = ef;
      let Lf = performance.now();
      const nf = () => {
          tf = setTimeout(Ef, 500)
        },
        Ef = () => {
          var Ef, af;
          if (tf = null, bf) return;
          const df = (sf = function(ff) {
            var tf, If;
            const bf = WE;
            return {
              on: (0, pt.c)(),
              playPage: Oc,
              sessionLive: ta && null !== bf && !bf.isStopped && !Yc && !jc,
              inGame: null !== Id || null !== ed || null !== Td,
              replay: ff,
              leaveShown: null !== Kd || null !== Dd,
              socketOpen: null !== aa && !aa.left,
              leaveUnwalked: qa || xa || Za,
              previewsOpen: null !== iE && !iE.pagePreviews().canDropInstance(),
              previewsStopped: null !== (tf = null === (If = iE) || void 0 === If ? void 0 : If.pagePreviews().isStopped) && void 0 !== tf && tf,
              loaderCan: (0, it.d)()
            }
          }(ff())).on ? sf.playPage ? sf.sessionLive ? sf.inGame ? {
            reason: "inGame",
            wait: "never"
          } : sf.replay ? {
            reason: "replay",
            wait: "never"
          } : sf.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : sf.loaderCan ? sf.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : sf.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : sf.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : sf.previewsOpen ? {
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
          var sf;
          if (null === df) return ef.cancel(), void
          function() {
            var ff, tf, If, bf, ef, Lf, nf, Ef;
            const af = WE;
            if (null === af) return;
            const df = performance.now();
            let sf = null;
            try {
              sf = (0, xt.o)()
            } catch {
              sf = null
            }
            const Df = null === sf ? 0 : sf.buffer.byteLength / 1048576;
            af.retire(), MD(), null === (ff = Vc) || void 0 === ff || ff(), Vc = null;
            const zf = null === (tf = null === (If = iE) || void 0 === If ? void 0 : If.pagePreviews().dropInstance()) || void 0 === tf || tf;
            null === (bf = Sc) || void 0 === bf || null === (ef = bf.__destroy_into_raw) || void 0 === ef || ef.call(bf), Sc = null, WE = null, fa = null, hE = null, vE = null, Sd = !1, Rd = null, Vd = null, xd = null, Aa = null, Ya = !1, Mc.forgetInstance(), null === (Lf = iE) || void 0 === Lf || Lf.pageBuiltInAnimationPack().forgetInstance(), null === (nf = PI.wasmNetReady) || void 0 === nf || nf.call(PI, (() => 0)), delete window[An], oa = null;
            const uf = lc;
            if (lc = null, Bc = null === uf ? 0 : kI(uf), null === (Ef = Kc) || void 0 === Ef || Ef.remove(), Kc = null, !zf) return void Hs("the previews kept the page's renderer as the core recycled");
            try {
              var Xf;
              null === (Xf = sf) || void 0 === Xf || Xf.grow(0)
            } catch (of) {
              console.warn(`${UE} the old core's memory would not detach its views`, of)
            }
            if (!(0, it.s)()) return void Hs("the loader kept the core's instance as it recycled");
            sf = null, ta = !1, ea = ba(), Yc = !1, jc = !0, Pc++, FE.resume(), (0, un.c)(), globalThis.__bloxdCoreRecycles = Pc, console.info(`${UE} core recycled: ${Df.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-df)} ms`)
          }();
          const Df = null !== (Ef = null === (af = iE) || void 0 === af ? void 0 : af.pagePreviews()) && void 0 !== Ef ? Ef : null;
          if ("previews" !== df.wait || null === Df) return "poll" !== df.wait || performance.now() - Lf >= 15e3 ? (ef.cancel(), void console.info(`${UE} core kept: ${df.reason}`)) : void nf();
          If = Df.onIdle((() => {
            If = null, bf || (Lf = performance.now(), nf())
          }))
        };
      (0, pt.b)().then((ff => {
        if (!bf) {
          if (null !== ff) return ef.cancel(), void console.info(`${UE} core kept: ${ff}`);
          Lf = performance.now(), nf()
        }
      }))
    }

    function qD() {
      FE.freeSounds()
    }

    function gD() {
      var ff;
      if (null === (ff = Rc) || void 0 === ff || ff.cancel(), !jc) return;
      jc = !1;
      const tf = performance.now();
      xc(Ac, (() => {})), ea.then((ff => {
        console.info(`${UE} core rebooted after recycle ${Pc}: ${null===ff?"failed":"running"} in ${Math.round(performance.now()-tf)} ms`)
      }))
    }

    function pD(ff, tf) {
      var If, bf;
      const ef = null !== (If = null === (bf = Xa) || void 0 === bf ? void 0 : bf.details()) && void 0 !== If ? If : {},
        Lf = ff.site === rE || ff.site === TE || ff.site === Pb.RENDER_RELOAD_SITE || ff.site === OE ? ff.error instanceof WebAssembly.RuntimeError || ff.error instanceof nb.e : !(0, cb.C)(ff.error) && (0, zb.M)(ff);
      Lf && ff.error instanceof Error && (0, xt.N)(ff.error);
      const nf = Lf || ff.site === zb.B ? (0, Pb.readTrap)(ff.error) : null,
        Ef = null !== nf && (0, fb.g)(nf.kind, nf.refusedBytes) ? nf.refusedBytes : 0,
        af = (0, Sb.o)(),
        df = null === oa ? (0, vL.m)(function() {
          try {
            return (0, xt.o)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Ef, af) : oa.ceilingMayRefuse(Ef, af),
        sf = Ef > 0 && !df && fD() && !(0, un.f)() ? (0, Sb.s)() : void 0;
      var Df;
      if (MD(), (0, un.f)()) return Tc.releaseNow(), console.warn(`${UE} the session stopped at ${ff.site} as the page reloads`, ff.error), void((0, cb.C)(ff.error) || (null === (Df = ff.header) || void 0 === Df ? void 0 : Df.lastError) === gI.Q.CoreBusy || (0, Pb.reportStoppedCore)(ff, tf, nf, {
        memoryDetails: ef,
        memoryStep: sf
      }));
      (0, Pb.showCrash)(ff, tf, nf, {
        memoryDetails: ef,
        memoryStep: sf
      })
    }

    function FD(ff) {
      var tf, If;
      let {
        text: bf,
        reload: ef,
        stillBlocked: Lf
      } = ff;
      if (Qc) return;
      Qc = !0, cc.done(), (0, Gb._)(), null === (tf = Kd) || void 0 === tf || tf.abort(), Kd = null, fn.e.release();
      const nf = Oc ? null !== (If = bf.cancel) && void 0 !== If ? If : "general:back" : null;
      !async function(ff, tf, If) {
        let bf = ff;
        for (; await ht(bf) && tf;) {
          if (null === If || lI(!1) || lI(!0)) return void(0, Tt.d)();
          bf = If
        }
        Oc && (0, Tt.c)("/")
      }({
        ...bf,
        cancel: nf
      }, ef, null === Lf ? null : {
        ...Lf,
        cancel: nf
      })
    }

    function HD(ff, tf) {
      const If = performance.now();
      return !(If - ga[ff] < jE) && (ga[ff] = If, console.warn(`${UE} ${tf}`), !0)
    }

    function fz(ff) {
      const {
        input: tf,
        net: If,
        worker: bf
      } = ff.rings, ef = ff.optionsDropped, Lf = tf.dropped + ef + If.dropped + bf.dropped + Fa;
      Lf !== pa && HD("dropped", `${Lf} records dropped so far (input ${tf.dropped}, options ${ef}, net ${If.dropped}, worker ${bf.dropped}, net-out ${Fa})`) && (pa = Lf)
    }

    function tz() {
      var ff, tf;
      const If = (0, Nb.h)();
      if (null === If) return null;
      const bf = (0, gb.h)(If);
      return {
        ...bf,
        horizontal: Math.min(bf.horizontal, null !== (ff = null === (tf = Xa) || void 0 === tf ? void 0 : tf.shedDistanceInUse()) && void 0 !== ff ? ff : 1 / 0)
      }
    }
    const Iz = new WeakSet;

    function bz(ff) {
      var tf, If;
      return {
        samples: Sd ? Zd : null,
        sunShadows: ff,
        renderDistance: null !== (tf = null === (If = tz()) || void 0 === If ? void 0 : If.horizontal) && void 0 !== tf ? tf : null
      }
    }

    function ez(ff) {
      Ld = ff, (0, Gb.Q)()
    }

    function Lz() {
      var ff, tf, If;
      const bf = tz();
      return {
        ...null === (ff = Xa) || void 0 === ff ? void 0 : ff.pageKillSnapshot(),
        renderDistance: null !== (tf = null === bf || void 0 === bf ? void 0 : bf.horizontal) && void 0 !== tf ? tf : null,
        renderDistanceVertical: null !== (If = null === bf || void 0 === bf ? void 0 : bf.vertical) && void 0 !== If ? If : null,
        chunkCap: Ca,
        budgetBasis: wa,
        renderBackend: (0, un.S)(),
        adPreload: nd,
        ...Pc > 0 && {
          coreRecycles: Pc
        },
        ...(0, Zb.d)(Ld)
      }
    }

    function nz() {
      var ff, tf, If, bf;
      if (null === Xa) return jc ? function() {
        const ff = new yn.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => Bc,
            jsHeapBytes: yn.i,
            jsHeapFloorBytes: (0, yn.g)((0, Mb.e)())
          }),
          tf = (0, xt.K)() ? (0, xt.o)().buffer.byteLength : 0;
        return ff.read(tf), {
          wasmMainMiB: Math.round(tf / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: Pc,
          ...ff.snapshot(),
          renderBackend: (0, un.S)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const ef = null !== (ff = null === (tf = xd) || void 0 === tf ? void 0 : tf.canvas) && void 0 !== ff ? ff : null;
      return {
        ...Xa.pageKillSnapshot(),
        renderBackend: (0, un.S)(),
        canvasW: null !== (If = null === ef || void 0 === ef ? void 0 : ef.width) && void 0 !== If ? If : null,
        canvasH: null !== (bf = null === ef || void 0 === ef ? void 0 : ef.height) && void 0 !== bf ? bf : null,
        canvasMP: null === ef ? null : Math.round(ef.width * ef.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === ef ? null : Zd,
        ...Pc > 0 && {
          coreRecycles: Pc
        }
      }
    }

    function Ez(ff) {
      var tf;
      console.info(`${UE} wasm memory at the session's end`, ff.details());
      const {
        wasmMainMiB: If,
        wasmWorkersMiB: bf,
        peakStoredChunks: ef
      } = ff.pageKillSnapshot(), Lf = navigator.deviceMemory;
      (0, wf.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: If,
        wasmWorkersMiB: bf,
        peakStoredChunks: ef
      }, {
        client: "wasm",
        renderBackend: null !== (tf = (0, un.S)()) && void 0 !== tf ? tf : "none",
        os: (0, xb.getOperatingSystem)(),
        deviceMemory: String(null !== Lf && void 0 !== Lf ? Lf : "unreported")
      })
    }

    function az() {
      null !== Xa && (Xa.refreshStats(), Ez(Xa))
    }

    function dz(ff, tf) {
      if (!ff.isStopped) try {
        tf()
      } catch (If) {
        ff.crash(zb.D, If)
      }
    }

    function cz() {
      return sa ??= If.e(96).then((() => If(54274))).catch((ff => {
        throw sa = null, ff
      })), sa
    }
    async function sz() {
      const {
        createWorldgenWorker: ff,
        worldgenWorkerReady: tf
      } = await cz();
      return await tf(), ff
    }

    function Dz(ff) {
      var tf;
      null === (tf = sa) || void 0 === tf || tf.then(ff, (() => {}))
    }
    const zz = {
      joined: () => Id,
      halted: () => Yc
    };

    function uz() {
      return performance.now() - Math.max(ha, va) >= RE
    }

    function Xz(ff) {
      const tf = document.hidden || Na ? "all" : "budget";
      Na = !0;
      const If = TD(ff, !1, tf);
      var bf;
      If && (fz(ff), null === (bf = Xa) || void 0 === bf || bf.afterFrame());
      return If
    }

    function oz(ff) {
      ff.isStopped || 0 === ff.rings.net.cursor || uz() && !Xz(ff) || ff.rings.net.cursor > 0 && performance.now() - va >= RE / 2 && function(ff) {
        Ga ??= setTimeout((() => {
          Ga = null, oz(ff)
        }), RE)
      }(ff)
    }

    function Cz(ff, tf) {
      return async function(ff, tf, If) {
        let {
          stop: bf,
          stillWanted: ef,
          beforeReload: Lf
        } = If;
        const nf = await (0, JL.l)(ff, {
          stillWanted: ef,
          beforeReload: async () => {
            bf(), await Promise.all([(0, Pb.flushCrashReports)(Tt.b), null === Lf || void 0 === Lf ? void 0 : Lf()])
          },
          reload: Tt.d
        });
        return nf || tf(), nf
      }(ff, tf, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: MD
      })
    }
    let wz = !1;

    function Uz() {
      return wz = !0, async function(ff, tf, bf) {
        const {
          gamePackSource: ef
        } = await If.e(149).then((() => If(42268)));
        await cD.packStep(ff, ((If, Lf) => If.packForGame(ff, ef(tf), Lf, bf)), bf)
      }(...arguments)
    }

    function Jz(ff) {
      ! function(ff, tf) {
        ff((ff => {
          null === ff || void 0 === ff || ff.subscribe((ff => {
            let {
              pack: If,
              gameSource: bf
            } = ff;
            tf(null === bf || null === If ? null : {
              pack: If,
              source: "" === bf ? null : bf
            })
          }))
        }))
      }(ED, ff)
    }
    let rz = !1,
      Tz = null,
      Oz = !1,
      kz = !1;

    function Kz() {
      var ff;
      rz || (rz = !0, yt = (ff, tf) => (0, Bt.w)(Qt.f.get().getCurrentLanguageCode(), ff, tf), Zc("play", Jt), (0, zf.p)(new hz), Ef.gameBridge.attach(dt), Sz().catch((() => {})), (0, ft.w)((ff => {
        St(ff.setTextHost)
      })), ff = Qz, ld.add(ff), function(ff) {
        for (const tf of Sa) ff(tf);
        Va.add(ff)
      }((ff => {
        Bz(lz[ff])
      })))
    }
    const lz = {
      booted: Lf.o.INITIALISE_NOA,
      texturesIn: Lf.o.REGISTRATION,
      modelsIn: Lf.o.SETUP_LIFEFORMS
    };

    function Bz(ff) {
      af.f.Os("matchmakeAndPlayStepCompleted", {
        step: ff,
        totalSubSteps: 1
      })
    }

    function Qz(ff) {
      if (!Oz) return;
      const {
        gameNameWithVariation: tf,
        lobbyName: If
      } = (0, zf.c)();
      if (ff.code === bf.c.serverUpdating.code && !(0, zf.k)()) return (new hz).leaveLive(), void Az(tf, If);
      Wf.d.leftGame(tf, ff.code), af.f.Os("unwantedLeftGame", {
        reason: Yz(ff),
        requiresRefresh: ff.requiresRefresh,
        canReconnect: null !== ff.reconnect,
        automaticallyReconnect: ff.reconnecting,
        canPlayAgain: ff.canPlayAgain,
        gameNameWithVariation: tf,
        lobbyName: If,
        leaveCode: ff.code
      }), (new hz).leaveLive()
    }

    function Yz(ff) {
      return null !== ff.reasonKey ? {
        translationKey: ff.reasonKey
      } : "gameOrPluginKick" === ff.name ? (0, vt.e)(ff.reason) : `You have disconnected from the server.\n${ff.reason}`
    }

    function Az(ff, tf) {
      var bf;
      bf = (0, df.B)(ff, tf), Promise.resolve().then((() => If(1845))).then((ff => {
        let {
          navigatePreserveSearch: tf
        } = ff;
        tf(bf)
      })).catch((ff => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ff), (0, Tt.c)(bf)
      }))
    }

    function Sz() {
      return Tz ??= Promise.all([If.e(97), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(119), If.e(308), If.e(309), If.e(118), If.e(290), If.e(278), If.e(123), If.e(61)]).then((() => If(42211))).then((ff => {
        try {
          ff.attachPlayGameSources()
        } catch (tf) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", tf),
            function(ff) {
              ea.then((tf => {
                null === tf || tf.isStopped || Yc ? console.warn(`${UE} the play sources threw as they attached, after the client stopped`, ff) : pD({
                  site: OE,
                  error: ff,
                  header: null
                }, HE)
              }))
            }(tf), tf
        }
      }), (ff => {
        throw Tz = null, new ft.d(ff)
      })), Tz
    }

    function Vz() {
      const ff = (0, st.e)().catch((ff => {
        throw new ft.d(ff)
      }));
      return Promise.all([Sz(), ff]).then((() => {}))
    }
    async function jz(ff, tf) {
      Kz(), wz = !0, Oz = !0;
      let If = {
          place: ff.place,
          matchedAt: ff.matchedAt
        },
        nf = ff.place.gameNameWithVariation;
      const Ef = (0, Df.i)();
      let af = null;
      const df = await qc({
        matchmake: async () => {
          let tf = If;
          if (If = null, null === tf) {
            const If = await ff.rematch();
            if (If.isError()) throw af = If.asError().forward(), new Error(If.asError().message);
            tf = {
              place: If.getValue(),
              matchedAt: performance.now()
            }
          }
          nf = tf.place.gameNameWithVariation, await (0, of.i)();
          return {
            target: await (0, ut.e)(ff.userContext, tf.place, aD(), Ef),
            matchedAt: tf.matchedAt,
            freshMs: ut.c
          }
        },
        pageReady: Vz,
        onFailure: (ff, tf) => {
          null === af && function(ff, tf) {
            cc.done(), (0, Pb.reportPageJoinFailure)(ff, HE, tf)
          }(ff, {
            sinceJoinStartMs: tf,
            game: nf
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ff.userContext.invalidateTrafficCode(),
        signal: tf
      });
      switch (df.kind) {
        case "joined":
          if (Ef) {
            setTimeout((() => {
              vf.ready()
            }), 0);
            const {
              game: ff
            } = df;
            (0, Df.A)((() => {
              ff.endJoinAd() && ((0, Xf.w)(), vf.adEnded())
            }))
          }
          return kz || (kz = !0, xf.l.setItem(Gf.Pb, xf.l.getItem(Gf.Pb) + 1), (0, Zf.is99NightsCrazyGamesBundle)() && xf.l.setItem(Gf.Mb, xf.l.getItem(Gf.Mb) + 1)), Oz ? (Bz(Lf.o.CONNECT_TO_GAME_SERVER), Bz(Lf.o.SHADER_PACK), function() {
            var ff, tf;
            return null !== (ff = null === (tf = Aa) || void 0 === tf ? void 0 : tf.runsInJoinedGame()) && void 0 !== ff && ff
          }() && (0, Nf.reportShaderPackSession)(ff.userContext, nf).catch((ff => {
            console.error("Failed to report the shader pack session", ff)
          })), function() {
            const ff = function() {
              var ff, tf;
              return null !== (ff = null === (tf = Aa) || void 0 === tf ? void 0 : tf.couldntRunInJoinedGame()) && void 0 !== ff ? ff : null
            }();
            null !== ff && (0, Nf.reportShaderPackCouldntRun)(ff)
          }(), ef.b.value(void 0)) : mz("The server ended the game as it joined");
        case "failed":
          if (!df.reloading) {
            if (null !== af) return af;
            if ((df.error instanceof Dt.m || df.error instanceof Dt.d) && df.error.code === bf.c.serverUpdating.code) {
              if (tf.aborted) return mz("Left the game while it loaded");
              const {
                gameNameWithVariation: ff,
                lobbyName: If
              } = (0, zf.c)();
              return Az(ff, If), mz("The server is updating")
            }
            return df.error instanceof rt.e ? ef.b.errorWithCode(df.error.messageKey, Lf.o.SHADER_PACK, {
              severity: "medium"
            }) : ef.b.errorWithCode(function(ff) {
              if (ff instanceof Dt.t || ff instanceof pf.d) return ff.message;
              if (Rz(ff)) return (0, ct.h)(ff.code, ff.serverText);
              return ct.c
            }(df.error), Lf.o.CONNECT_TO_GAME_SERVER, {
              error: Pz(df.error) ? df.error : void 0,
              severity: yz(df.error),
              gameServerUnreachable: (0, zt.e)(df.error),
              joinFailure: (0, zt.h)(df.error),
              rematch: (0, qf.d)(df.error),
              gameRefused: (0, gf.c)(df.error)
            })
          }
          return mz("Reloading into the new build");
        case "stopped":
          return mz("The game client stopped, and shows why");
        case "Ht":
          return mz("Left the game while it loaded")
      }
    }

    function Rz(ff) {
      return ff instanceof Dt.m || ff instanceof Dt.d && "attach" !== ff.stage
    }

    function Pz(ff) {
      return !(ff instanceof Dt.t) && !Rz(ff) && void 0 === (0, zt.e)(ff)
    }

    function yz(ff) {
      return Rz(ff) ? ff instanceof Dt.d && (0, ct.f)(ff.code).requiresRefresh ? "medium" : "low" : Pz(ff) || ff instanceof Dt.t ? "medium" : "low"
    }

    function mz(ff) {
      return ef.b.errorWithCode(ff, Lf.o.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Ht: !0
      })
    }
    class hz {
      leave(ff) {
        if ((0, Ff.e)()) {
          var tf, If;
          if ((0, nf.d)()) return;
          (0, uf.e)(!0 === (null === (tf = (0, Ff.i)()) || void 0 === tf || null === (If = tf.currentViewer) || void 0 === If ? void 0 : If.unsavedChanges), ff)
        } else this.leaveLive()
      }
      leaveLive() {
        var ff;
        wz && (null === (ff = aD()) || void 0 === ff || ff.endGamePack());
        if (!Oz) return;
        Oz = !1, (0, Mf.c)();
        try {
          var tf;
          null === (tf = (0, ft.u)()) || void 0 === tf || tf.clearWasmCameraScreen()
        } catch (bf) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", bf)
        }
        const {
          gameNameWithVariation: If
        } = (0, zf.c)();
        try {
          cs()
        } finally {
          (0, zf.t)({
            websocketUrl: null
          }), af.f.Os("leaveGame", {
            gameNameWithVariation: If
          }), (0, sf.Q)(), WD(Ff.e)
        }
      }
      isReplay() {
        return (0, Ff.e)()
      }
    }
  },
  42110: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      h: () => bf,
      k: () => Ef,
      o: () => nf
    });
    const bf = 12e4,
      ef = 3e4,
      Lf = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ff => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ff), () => {
          document.removeEventListener("visibilitychange", ff)
        })
      };

    function nf(ff) {
      return `it sent no start within ${Math.round(ff)} ms`
    }
    class Ef {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lf;
        this.timeoutMs = ff, this.onTimeout = tf, this.now = If, this.visibility = bf, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = bf.listen((() => {
          this.onVisibility()
        })), bf.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ff = this.step;
        return null === ff ? 0 : Math.min(this.now() - ff.at, ff.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ff = this.timeoutMs - this.counted;
        if (ff <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const tf = Math.min(ff, 5e3);
        this.step = {
          at: this.now(),
          ms: tf
        }, this.arm(tf, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ff, tf) {
        this.timer = setTimeout((() => {
          this.timer = null, tf()
        }), ff)
      }
    }
  },
  37274: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    var bf = If(876);

    function ef(ff) {
      return [Math.max(bf.d.maxChunkHorizAddDistance, ff[0]), Math.max(bf.d.maxChunkVertAddDistance, ff[1])]
    }
  },
  42040: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    const bf = {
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
for (const ff in modules) Object.freeze(modules[ff]);