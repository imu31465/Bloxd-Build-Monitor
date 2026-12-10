export const id = 93;
export const ids = [93];
export const modules = {
  40189: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      noteJsEngine: () => vf,
      noteJsJoin: () => Zf,
      noteWasmJoin: () => xf,
      noteWasmPick: () => Nf,
      noteWebGpuLoss: () => Mf,
      startWebGpuLossDebug: () => hf
    });
    var bf = If(440),
      ef = If(22),
      Lf = If(5154),
      nf = If(5190),
      Ef = If(99),
      af = If(109),
      df = If(39754),
      sf = If(36),
      Df = If(775),
      zf = If(987),
      uf = If(998),
      Xf = If(1018),
      of = If(2847),
      Cf = If(452),
      wf = If(1012),
      Uf = If(37271);
    const Jf = 40,
      rf = 160;

    function Tf(ff, tf) {
      return `"${(ff.length>tf?`${ff.slice(0,tf)}...`:ff).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Of(ff) {
      return ff ? "yes" : "no"
    }

    function kf(ff) {
      var tf;
      const If = ff.storedRenderer;
      return [`loss holds ${Of(ff.lossHolds)}`, `stops packs ${Of(ff.lossStopsPack)}`, `any loss ${Of(ff.anyLoss)}`, `old intel ${Of(ff.oldIntelDriver)}`, `few wasm memories ${Of(ff.fewWasmMemories)}`, `default off for packs ${Of(ff.defaultOffForPacks)}`, `default off reason ${null!==(tf=ff.defaultOffReason)&&void 0!==tf?tf:"none"}`, `setting ${ff.setting?"on":"off"} (stored ${null===ff.settingStored?"unset":ff.settingStored?"on":"off"})`, `renderer url ${null===ff.urlRenderer?"none":Tf(ff.urlRenderer,12)}, stored ${null===If||void 0===If?"none":Tf(String(If),12)}`].join(", ")
    }

    function Kf(ff) {
      if (null === ff) return "no renderer settled";
      const {
        requested: tf,
        choice: If,
        source: bf,
        fallbackReason: ef
      } = ff;
      return `renderer requested ${tf}, runs ${If}, from ${bf}${null===ef?"":`, fell back: ${Tf(ef,80)}`}`
    }

    function lf(ff, tf) {
      return ff ? `stopping packs: iOS, ${null!==tf&&void 0!==tf?tf:1} losses in a row within a day` : "stopping packs"
    }

    function Bf(ff) {
      var tf, If, bf;
      return `pick (wasm): backend ${null!==(tf=ff.backend)&&void 0!==tf?tf:"none"}, webgpu fallback ${null!==(If=ff.reason)&&void 0!==If?If:"none"}, from ${null!==(bf=ff.source)&&void 0!==bf?bf:"none"}, storage pull breaks ${Of(ff.storagePullBreaks)}; packs run ${Of("webgpu"===ff.backend)}, else ${ff.noWebGpu}`
    }

    function Qf(ff, tf, If) {
      return `pack ${null===ff?"(name not read)":Tf(ff,Jf)} ${tf}${null===If?"":`, ${If} variants`}`
    }
    const Yf = "shaderPack:failedWebGpuOff",
      Af = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const ff = !this.noPackSaid;
          return this.noPackSaid = !0, ff
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Sf = null,
      Vf = null,
      jf = 0;

    function Rf(ff) {
      (0, of.i)("webgpuloss", ff)
    }

    function Pf() {
      return {
        lossHolds: (0, uf.w)(),
        lossStopsPack: (0, uf.E)(),
        anyLoss: (0, uf.l)(),
        oldIntelDriver: !0 === sf.l.getItem(Df.C),
        fewWasmMemories: (0, zf.d)(),
        defaultOffForPacks: ef.c.isWebGpuDefaultOff(),
        defaultOffReason: ef.c.webGpuDefaultOffReason(),
        settingStored: sf.l.getItem(bf.vc),
        setting: ef.c.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: af.currentUrl.getSearchParam(df.c),
        storedRenderer: sf.l.getItem(df.e)
      }
    }

    function yf(ff) {
      return function(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ff || void 0 === ff) return "none";
        if ("object" !== typeof ff) return `unreadable (${typeof ff})`;
        const ef = ff,
          Lf = "number" === typeof ef.at ? ef.at : null,
          nf = ["browser " + (tf ? "this one" : "another"), null === Lf ? "no time" : `set ${((If-Lf)/Cf.l).toFixed(1)} h ago`, `losses ${"number"===typeof ef.losses?ef.losses:"unset (1)"}${null!==Lf&&If-Lf<Cf.j?", the last within a day":""}`, `first page ${"hidden"===ef.firstPage||"visible"===ef.firstPage?ef.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof ef.holdStep?ef.holdStep:"unset (1)"}${bf?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== ef.reason || void 0 !== ef.message) {
          const ff = "string" === typeof ef.reason ? Tf(ef.reason, wf.c) : "no reason";
          nf.push(`cause ${ff} ${!0===ef.causeSent?"reported":"unreported"}`)
        }
        return nf.join(", ")
      }(ff, function(ff) {
        try {
          return "object" === typeof ff && null !== ff && ff.browser === (0, uf.j)()
        } catch {
          return !1
        }
      }(ff), Date.now(), "ios" === (0, Ef.getOperatingSystem)())
    }

    function mf() {
      const ff = (0, uf.q)().now;
      return "number" === typeof(null === ff || void 0 === ff ? void 0 : ff.losses) ? ff.losses : null
    }

    function hf() {
      const {
        atLoad: ff,
        now: tf,
        unreported: If
      } = (0, uf.q)(), bf = JSON.stringify(ff) === JSON.stringify(tf) ? "ls" : `now ${yf(tf)}`;
      Rf(`load (wasm, os ${(0,Ef.getOperatingSystem)()}): stored loss ${yf(ff)}; ${bf}; cause kept apart ${function(ff,tf){if(null===ff||void 0===ff)return"none";const{reason:If,at:bf}="object"===typeof ff?ff:{},ef="number"===typeof bf?`
        set $ {
          ((tf - bf) / Cf.l).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof If ? Tf(If, wf.c) : "no reason"
        }, $ {
          ef
        }
        `}((0,Xf.e)(),Date.now())}; unreported ${function(ff,tf){if(null===ff||void 0===ff||"object"!==typeof ff)return"none";const If=ff;return tf.map((ff=>`${ff} ${"number"===typeof If[ff]?If[ff]:0}`)).join(", ")}(If,uf.g)}; webgpu_loss_page ${uf.z}`), Rf(`load: ${kf(Pf())}; pack expected ${(0,nf.g)(Ef.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function vf(ff) {
      Sf = ff, Rf(function(ff, tf, If) {
        const bf = ff.setting ? "the setting is on" : (0, Uf.e)(ff.packActive, ff.defaultOffForPacks) ? "the pack forces it" : ff.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Of(ff.useWebGpu)} (${bf}); ${Kf(tf)}; webgpu fallback ${null!==If&&void 0!==If?If:"unset"}`
      }(ff, (0, Lf.b)(), (0, Ef.getWebGpuFallbackReason)()))
    }

    function Nf(ff) {
      Vf = ff, Rf(Bf(ff))
    }
    async function Gf(ff, tf, bf, ef) {
      const Lf = ++jf,
        nf = await async function(ff) {
          var tf, bf;
          const [{
            shaderPackPage: ef,
            harnessShaderPackMode: Lf
          }, {
            getShaderPackPolicy: nf
          }, {
            packRunsIn: Ef
          }] = await Promise.all([Promise.resolve().then((() => If(5163))), If.e(124).then((() => If(52850))), If.e(175).then((() => If(53202)))]), af = await ef.load();
          if ("none" === af.status) return null;
          const df = null !== (tf = Lf()) && void 0 !== tf ? tf : nf(ff),
            sf = "active" === af.status ? af.pack.variants : af.variants,
            Df = Ef(sf, df);
          return {
            text: `${"active"===af.status?Qf(af.pack.name,"active",sf.length):Qf(null,`blocked (${af.messageKey})`,null!==(bf=null===sf||void 0===sf?void 0:sf.length)&&void 0!==bf?bf:null)}; game policy ${df}, runs in it ${Df?"yes":"no"}`,
            runs: Df
          }
        }(ff);
      if (null === nf) return void(Af.noPack() && Rf(`join ${Lf}: no shader pack on this page (further joins without one not logged)`));
      const Ef = Af.join();
      if ("none" === Ef) return;
      if ("cap" === Ef) return void Rf(`join ${Lf}: further joins not logged`);
      const af = function(ff) {
          switch (ff.status) {
            case "ok":
              return void 0 === ff.couldntRun ? "joined" : `joined without the pack: ${ff.couldntRun}`;
            case "Ht":
              return "Ht";
            case "failed":
              return `failed: ${ff.messageKey}`
          }
        }(tf),
        df = ("ok" === tf.status ? tf.couldntRun : "failed" === tf.status ? tf.messageKey : void 0) === Yf ? `; cause: ${ef()}` : "";
      "outcome" !== Ef ? (Rf(`join ${Lf}: ${nf.text}`), nf.runs && (Rf(`join ${Lf}: needs WebGPU; ${bf()}`), Rf(`join ${Lf}: ${kf(Pf())}`)), Rf(`join ${Lf}: ${af}${df}`)) : Rf(`join ${Lf}: ${af}${df}`)
    }

    function Zf(ff, tf, If) {
      var bf;
      const ef = null !== (bf = null === tf || void 0 === tf ? void 0 : tf.isRunning()) && void 0 !== bf && bf;
      return Gf(ff, If, (() => `Lite runtime ${null===tf?"no":"yes, running "+(ef?"yes":"no")}; ${Kf((0,Lf.b)())}`), (() => function(ff, tf, If, bf) {
        if (null === ff) return "engine choice not seen";
        if (!ff.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (tf.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Uf.e)(ff.packActive, ff.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!tf.lossStopsPack) return (tf.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${lf(If,bf)}`
      }(Sf, Pf(), "ios" === (0, Ef.getOperatingSystem)(), mf())))
    }

    function xf(ff, tf, If) {
      return Gf(ff, null !== tf ? {
        status: "failed",
        messageKey: tf
      } : {
        status: "ok",
        couldntRun: null !== If && void 0 !== If ? If : void 0
      }, (() => null === Vf ? "pick not seen" : Bf(Vf)), (() => function(ff, tf, If, bf) {
        var ef, Lf, nf, Ef;
        return null === ff ? "pick not seen" : "off_after_loss" === ff.reason ? `off after a loss, ${"pack"===ff.source?lf(If,bf):`from ${null!==(Ef=ff.source)&&void 0!==Ef?Ef:"none"}`}` : "not_requested" === ff.reason ? `not requested, from ${null!==(nf=ff.source)&&void 0!==nf?nf:"none"} (setting ${tf.setting?"on":"off"})` : `${null!==(ef=ff.reason)&&void 0!==ef?ef:"none"}, from ${null!==(Lf=ff.source)&&void 0!==Lf?Lf:"none"}`
      }(Vf, Pf(), "ios" === (0, Ef.getOperatingSystem)(), mf())))
    }

    function Mf(ff, tf, If) {
      const bf = Af.loss();
      if ("none" === bf) return;
      if ("cap" === bf) return void Rf("further losses not logged");
      const ef = Pf();
      Rf(function(ff, tf, If, bf) {
        return `loss (${ff}): ${tf}${null===If?"":` ${Tf(If,rf)}`}; ${bf}`
      }(ff, tf, If, `stored ${yf((0,uf.q)().now)}; holds ${ef.lossHolds?"yes":"no"}, stops packs ${ef.lossStopsPack?"yes":"no"}`))
    }
  },
  37271: (ff, tf, If) => {
    function bf(ff, tf) {
      return ff && !tf
    }
    If.d(tf, {
      e: () => bf
    })
  },
  39754: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      e: () => ef
    });
    const bf = "renderer",
      ef = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);