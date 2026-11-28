export const id = 81;
export const ids = [81];
export const modules = {
  37992: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      noteJsEngine: () => KJ,
      noteJsJoin: () => yJ,
      noteWasmJoin: () => DJ,
      noteWasmPick: () => lJ,
      noteWebGpuLoss: () => BJ,
      startWebGpuLossDebug: () => OJ
    });
    var eJ = cJ(365),
      sJ = cJ(16),
      nJ = cJ(3971),
      WJ = cJ(4775),
      PJ = cJ(676),
      xJ = cJ(80),
      FJ = cJ(90),
      iJ = cJ(3980),
      hJ = cJ(31),
      SJ = cJ(101),
      RJ = cJ(336),
      CJ = cJ(351),
      tJ = cJ(659),
      gJ = cJ(4010),
      pJ = cJ(378),
      qJ = cJ(375),
      jJ = cJ(35394);
    const IJ = 40,
      wJ = 160;

    function LJ(JJ, ZJ) {
      return `"${(JJ.length>ZJ?`${JJ.slice(0,ZJ)}...`:JJ).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function AJ(JJ) {
      return JJ ? "yes" : "no"
    }

    function bJ(JJ) {
      var ZJ;
      const cJ = JJ.storedRenderer;
      return [`loss holds ${AJ(JJ.lossHolds)}`, `stops packs ${AJ(JJ.lossStopsPack)}`, `any loss ${AJ(JJ.anyLoss)}`, `old intel ${AJ(JJ.oldIntelDriver)}`, `few wasm memories ${AJ(JJ.fewWasmMemories)}`, `default off for packs ${AJ(JJ.defaultOffForPacks)}`, `default off reason ${null!==(ZJ=JJ.defaultOffReason)&&void 0!==ZJ?ZJ:"none"}`, `setting ${JJ.setting?"on":"off"} (stored ${null===JJ.settingStored?"unset":JJ.settingStored?"on":"off"})`, `renderer url ${null===JJ.urlRenderer?"none":LJ(JJ.urlRenderer,12)}, stored ${null===cJ||void 0===cJ?"none":LJ(String(cJ),12)}`].join(", ")
    }

    function EJ(JJ) {
      if (null === JJ) return "no renderer settled";
      const {
        requested: ZJ,
        choice: cJ,
        source: eJ,
        fallbackReason: sJ
      } = JJ;
      return `renderer requested ${ZJ}, runs ${cJ}, from ${eJ}${null===sJ?"":`, fell back: ${LJ(sJ,80)}`}`
    }

    function HJ(JJ, ZJ) {
      return JJ ? `stopping packs: iOS, ${null!==ZJ&&void 0!==ZJ?ZJ:1} losses in a row within a day` : "stopping packs"
    }

    function aJ(JJ) {
      var ZJ, cJ, eJ;
      return `pick (wasm): backend ${null!==(ZJ=JJ.backend)&&void 0!==ZJ?ZJ:"none"}, webgpu fallback ${null!==(cJ=JJ.reason)&&void 0!==cJ?cJ:"none"}, from ${null!==(eJ=JJ.source)&&void 0!==eJ?eJ:"none"}, storage pull breaks ${AJ(JJ.storagePullBreaks)}; packs run ${AJ("webgpu"===JJ.backend)}, else ${JJ.noWebGpu}`
    }

    function vJ(JJ, ZJ, cJ) {
      return `pack ${null===JJ?"(name not read)":LJ(JJ,IJ)} ${ZJ}${null===cJ?"":`, ${cJ} variants`}`
    }
    const zJ = "shaderPack:failedWebGpuOff",
      QJ = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const JJ = !this.noPackSaid;
          return this.noPackSaid = !0, JJ
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let VJ = null,
      GJ = null,
      kJ = 0;

    function dJ(JJ) {
      (0, gJ.l)("webgpuloss", JJ)
    }

    function MJ() {
      return {
        lossHolds: (0, CJ.F)(),
        lossStopsPack: (0, CJ.L)(),
        anyLoss: (0, CJ.o)(),
        oldIntelDriver: !0 === hJ.k.getItem(SJ.J),
        fewWasmMemories: (0, RJ.i)(),
        defaultOffForPacks: sJ.d.isWebGpuDefaultOff(),
        defaultOffReason: sJ.d.webGpuDefaultOffReason(),
        settingStored: hJ.k.getItem(eJ.nc),
        setting: sJ.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: FJ.currentUrl.getSearchParam(iJ.b),
        storedRenderer: hJ.k.getItem(iJ.c)
      }
    }

    function YJ(JJ) {
      return function(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === JJ || void 0 === JJ) return "none";
        if ("object" !== typeof JJ) return `unreadable (${typeof JJ})`;
        const sJ = JJ,
          nJ = "number" === typeof sJ.at ? sJ.at : null,
          WJ = ["browser " + (ZJ ? "this one" : "another"), null === nJ ? "no time" : `set ${((cJ-nJ)/pJ.n).toFixed(1)} h ago`, `losses ${"number"===typeof sJ.losses?sJ.losses:"unset (1)"}${null!==nJ&&cJ-nJ<pJ.j?", the last within a day":""}`, `first page ${"hidden"===sJ.firstPage||"visible"===sJ.firstPage?sJ.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof sJ.holdStep?sJ.holdStep:"unset (1)"}${eJ?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== sJ.reason || void 0 !== sJ.message) {
          const JJ = "string" === typeof sJ.reason ? LJ(sJ.reason, qJ.d) : "no reason";
          WJ.push(`cause ${JJ} ${!0===sJ.causeSent?"reported":"unreported"}`)
        }
        return WJ.join(", ")
      }(JJ, function(JJ) {
        try {
          return "object" === typeof JJ && null !== JJ && JJ.browser === (0, CJ.k)()
        } catch {
          return !1
        }
      }(JJ), Date.now(), "ios" === (0, xJ.getOperatingSystem)())
    }

    function uJ() {
      const JJ = (0, CJ.w)().now;
      return "number" === typeof(null === JJ || void 0 === JJ ? void 0 : JJ.losses) ? JJ.losses : null
    }

    function OJ() {
      const {
        atLoad: JJ,
        now: ZJ,
        unreported: cJ
      } = (0, CJ.w)(), eJ = JSON.stringify(JJ) === JSON.stringify(ZJ) ? "Ih" : `now ${YJ(ZJ)}`;
      dJ(`load (${PJ.E?"wasm":"js"}, os ${(0,xJ.getOperatingSystem)()}): stored loss ${YJ(JJ)}; ${eJ}; cause kept apart ${function(JJ,ZJ){if(null===JJ||void 0===JJ)return"none";const{reason:cJ,at:eJ}="object"===typeof JJ?JJ:{},sJ="number"===typeof eJ?`
        set $ {
          ((ZJ - eJ) / pJ.n).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof cJ ? LJ(cJ, qJ.d) : "no reason"
        }, $ {
          sJ
        }
        `}((0,tJ.f)(),Date.now())}; unreported ${function(JJ,ZJ){if(null===JJ||void 0===JJ||"object"!==typeof JJ)return"none";const cJ=JJ;return ZJ.map((JJ=>`${JJ} ${"number"===typeof cJ[JJ]?cJ[JJ]:0}`)).join(", ")}(cJ,CJ.h)}; webgpu_loss_page ${CJ.H}`), dJ(`load: ${bJ(MJ())}; pack expected ${(0,WJ.g)(xJ.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function KJ(JJ) {
      VJ = JJ, dJ(function(JJ, ZJ, cJ) {
        const eJ = JJ.setting ? "the setting is on" : (0, jJ.e)(JJ.packActive, JJ.defaultOffForPacks) ? "the pack forces it" : JJ.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${AJ(JJ.useWebGpu)} (${eJ}); ${EJ(ZJ)}; webgpu fallback ${null!==cJ&&void 0!==cJ?cJ:"unset"}`
      }(JJ, (0, nJ.i)(), (0, xJ.getWebGpuFallbackReason)()))
    }

    function lJ(JJ) {
      GJ = JJ, dJ(aJ(JJ))
    }
    async function NJ(JJ, ZJ, eJ, sJ) {
      const nJ = ++kJ,
        WJ = await async function(JJ) {
          var ZJ, eJ;
          const [{
            shaderPackPage: sJ,
            harnessShaderPackMode: nJ
          }, {
            getShaderPackPolicy: WJ
          }, {
            packRunsIn: PJ
          }] = await Promise.all([cJ.e(138).then((() => cJ(40844))), cJ.e(108).then((() => cJ(45412))), cJ.e(162).then((() => cJ(45415)))]), xJ = await sJ.load();
          if ("none" === xJ.status) return null;
          const FJ = null !== (ZJ = nJ()) && void 0 !== ZJ ? ZJ : WJ(JJ),
            iJ = "active" === xJ.status ? xJ.pack.variants : xJ.variants,
            hJ = PJ(iJ, FJ);
          return {
            text: `${"active"===xJ.status?vJ(xJ.pack.name,"active",iJ.length):vJ(null,`blocked (${xJ.messageKey})`,null!==(eJ=null===iJ||void 0===iJ?void 0:iJ.length)&&void 0!==eJ?eJ:null)}; game policy ${FJ}, runs in it ${hJ?"yes":"no"}`,
            runs: hJ
          }
        }(JJ);
      if (null === WJ) return void(QJ.noPack() && dJ(`join ${nJ}: no shader pack on this page (further joins without one not logged)`));
      const PJ = QJ.join();
      if ("none" === PJ) return;
      if ("cap" === PJ) return void dJ(`join ${nJ}: further joins not logged`);
      const xJ = function(JJ) {
          switch (JJ.status) {
            case "ok":
              return void 0 === JJ.couldntRun ? "joined" : `joined without the pack: ${JJ.couldntRun}`;
            case "QJ":
              return "QJ";
            case "failed":
              return `failed: ${JJ.messageKey}`
          }
        }(ZJ),
        FJ = ("ok" === ZJ.status ? ZJ.couldntRun : "failed" === ZJ.status ? ZJ.messageKey : void 0) === zJ ? `; cause: ${sJ()}` : "";
      "outcome" !== PJ ? (dJ(`join ${nJ}: ${WJ.text}`), WJ.runs && (dJ(`join ${nJ}: needs WebGPU; ${eJ()}`), dJ(`join ${nJ}: ${bJ(MJ())}`)), dJ(`join ${nJ}: ${xJ}${FJ}`)) : dJ(`join ${nJ}: ${xJ}${FJ}`)
    }

    function yJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = null !== (eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.isRunning()) && void 0 !== eJ && eJ;
      return NJ(JJ, cJ, (() => `Lite runtime ${null===ZJ?"no":"yes, running "+(sJ?"yes":"no")}; ${EJ((0,nJ.i)())}`), (() => function(JJ, ZJ, cJ, eJ) {
        if (null === JJ) return "engine choice not seen";
        if (!JJ.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (ZJ.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, jJ.e)(JJ.packActive, JJ.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!ZJ.lossStopsPack) return (ZJ.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${HJ(cJ,eJ)}`
      }(VJ, MJ(), "ios" === (0, xJ.getOperatingSystem)(), uJ())))
    }

    function DJ(JJ, ZJ, cJ) {
      return NJ(JJ, null !== ZJ ? {
        status: "failed",
        messageKey: ZJ
      } : {
        status: "ok",
        couldntRun: null !== cJ && void 0 !== cJ ? cJ : void 0
      }, (() => null === GJ ? "pick not seen" : aJ(GJ)), (() => function(JJ, ZJ, cJ, eJ) {
        var sJ, nJ, WJ, PJ;
        return null === JJ ? "pick not seen" : "off_after_loss" === JJ.reason ? `off after a loss, ${"pack"===JJ.source?HJ(cJ,eJ):`from ${null!==(PJ=JJ.source)&&void 0!==PJ?PJ:"none"}`}` : "not_requested" === JJ.reason ? `not requested, from ${null!==(WJ=JJ.source)&&void 0!==WJ?WJ:"none"} (setting ${ZJ.setting?"on":"off"})` : `${null!==(sJ=JJ.reason)&&void 0!==sJ?sJ:"none"}, from ${null!==(nJ=JJ.source)&&void 0!==nJ?nJ:"none"}`
      }(GJ, MJ(), "ios" === (0, xJ.getOperatingSystem)(), uJ())))
    }

    function BJ(JJ, ZJ, cJ) {
      const eJ = QJ.loss();
      if ("none" === eJ) return;
      if ("cap" === eJ) return void dJ("further losses not logged");
      const sJ = MJ();
      dJ(function(JJ, ZJ, cJ, eJ) {
        return `loss (${JJ}): ${ZJ}${null===cJ?"":` ${LJ(cJ,wJ)}`}; ${eJ}`
      }(JJ, ZJ, cJ, `stored ${YJ((0,CJ.w)().now)}; holds ${sJ.lossHolds?"yes":"no"}, stops packs ${sJ.lossStopsPack?"yes":"no"}`))
    }
  },
  35394: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return JJ && !ZJ
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);