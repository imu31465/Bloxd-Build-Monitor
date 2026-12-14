export const id = 93;
export const ids = [93];
export const modules = {
  40128: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      noteJsEngine: () => zT,
      noteJsJoin: () => pT,
      noteWasmJoin: () => nT,
      noteWasmPick: () => sT,
      noteWebGpuLoss: () => vT,
      startWebGpuLossDebug: () => qT
    });
    var dT = NT(425),
      yT = NT(26),
      rT = NT(5355),
      xT = NT(5411),
      YT = NT(120),
      GT = NT(129),
      oT = NT(39749),
      VT = NT(46),
      hT = NT(774),
      mT = NT(991),
      WT = NT(997),
      BT = NT(1017),
      FT = NT(1608),
      RT = NT(433),
      ST = NT(1005),
      AT = NT(37251);
    const DT = 40,
      MT = 160;

    function uT(TT, wT) {
      return `"${(TT.length>wT?`${TT.slice(0,wT)}...`:TT).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function fT(TT) {
      return TT ? "yes" : "no"
    }

    function kT(TT) {
      var wT;
      const NT = TT.storedRenderer;
      return [`loss holds ${fT(TT.lossHolds)}`, `stops packs ${fT(TT.lossStopsPack)}`, `any loss ${fT(TT.anyLoss)}`, `old intel ${fT(TT.oldIntelDriver)}`, `few wasm memories ${fT(TT.fewWasmMemories)}`, `default off for packs ${fT(TT.defaultOffForPacks)}`, `default off reason ${null!==(wT=TT.defaultOffReason)&&void 0!==wT?wT:"none"}`, `setting ${TT.setting?"on":"off"} (stored ${null===TT.settingStored?"unset":TT.settingStored?"on":"off"})`, `renderer url ${null===TT.urlRenderer?"none":uT(TT.urlRenderer,12)}, stored ${null===NT||void 0===NT?"none":uT(String(NT),12)}`].join(", ")
    }

    function XT(TT) {
      if (null === TT) return "no renderer settled";
      const {
        requested: wT,
        choice: NT,
        source: dT,
        fallbackReason: yT
      } = TT;
      return `renderer requested ${wT}, runs ${NT}, from ${dT}${null===yT?"":`, fell back: ${uT(yT,80)}`}`
    }

    function UT(TT, wT) {
      return TT ? `stopping packs: iOS, ${null!==wT&&void 0!==wT?wT:1} losses in a row within a day` : "stopping packs"
    }

    function lT(TT) {
      var wT, NT, dT;
      return `pick (wasm): backend ${null!==(wT=TT.backend)&&void 0!==wT?wT:"none"}, webgpu fallback ${null!==(NT=TT.reason)&&void 0!==NT?NT:"none"}, from ${null!==(dT=TT.source)&&void 0!==dT?dT:"none"}, storage pull breaks ${fT(TT.storagePullBreaks)}; packs run ${fT("webgpu"===TT.backend)}, else ${TT.noWebGpu}`
    }

    function bT(TT, wT, NT) {
      return `pack ${null===TT?"(name not read)":uT(TT,DT)} ${wT}${null===NT?"":`, ${NT} variants`}`
    }
    const gT = "shaderPack:failedWebGpuOff",
      eT = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const TT = !this.noPackSaid;
          return this.noPackSaid = !0, TT
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let LT = null,
      ET = null,
      iT = 0;

    function cT(TT) {
      (0, FT.h)("webgpuloss", TT)
    }

    function KT() {
      return {
        lossHolds: (0, WT.C)(),
        lossStopsPack: (0, WT.J)(),
        anyLoss: (0, WT.n)(),
        oldIntelDriver: !0 === VT.i.getItem(hT.L),
        fewWasmMemories: (0, mT.b)(),
        defaultOffForPacks: yT.b.isWebGpuDefaultOff(),
        defaultOffReason: yT.b.webGpuDefaultOffReason(),
        settingStored: VT.i.getItem(dT.hc),
        setting: yT.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: GT.currentUrl.getSearchParam(oT.b),
        storedRenderer: VT.i.getItem(oT.e)
      }
    }

    function jT(TT) {
      return function(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === TT || void 0 === TT) return "none";
        if ("object" !== typeof TT) return `unreadable (${typeof TT})`;
        const yT = TT,
          rT = "number" === typeof yT.at ? yT.at : null,
          xT = ["browser " + (wT ? "this one" : "another"), null === rT ? "no time" : `set ${((NT-rT)/RT.k).toFixed(1)} h ago`, `losses ${"number"===typeof yT.losses?yT.losses:"unset (1)"}${null!==rT&&NT-rT<RT.h?", the last within a day":""}`, `first page ${"hidden"===yT.firstPage||"visible"===yT.firstPage?yT.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof yT.holdStep?yT.holdStep:"unset (1)"}${dT?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== yT.reason || void 0 !== yT.message) {
          const TT = "string" === typeof yT.reason ? uT(yT.reason, ST.c) : "no reason";
          xT.push(`cause ${TT} ${!0===yT.causeSent?"reported":"unreported"}`)
        }
        return xT.join(", ")
      }(TT, function(TT) {
        try {
          return "object" === typeof TT && null !== TT && TT.browser === (0, WT.j)()
        } catch {
          return !1
        }
      }(TT), Date.now(), "ios" === (0, YT.getOperatingSystem)())
    }

    function PT() {
      const TT = (0, WT.u)().now;
      return "number" === typeof(null === TT || void 0 === TT ? void 0 : TT.losses) ? TT.losses : null
    }

    function qT() {
      const {
        atLoad: TT,
        now: wT,
        unreported: NT
      } = (0, WT.u)(), dT = JSON.stringify(TT) === JSON.stringify(wT) ? "gh" : `now ${jT(wT)}`;
      cT(`load (wasm, os ${(0,YT.getOperatingSystem)()}): stored loss ${jT(TT)}; ${dT}; cause kept apart ${function(TT,wT){if(null===TT||void 0===TT)return"none";const{reason:NT,at:dT}="object"===typeof TT?TT:{},yT="number"===typeof dT?`
        set $ {
          ((wT - dT) / RT.k).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof NT ? uT(NT, ST.c) : "no reason"
        }, $ {
          yT
        }
        `}((0,BT.k)(),Date.now())}; unreported ${function(TT,wT){if(null===TT||void 0===TT||"object"!==typeof TT)return"none";const NT=TT;return wT.map((TT=>`${TT} ${"number"===typeof NT[TT]?NT[TT]:0}`)).join(", ")}(NT,WT.g)}; webgpu_loss_page ${WT.E}`), cT(`load: ${kT(KT())}; pack expected ${(0,xT.h)(YT.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function zT(TT) {
      LT = TT, cT(function(TT, wT, NT) {
        const dT = TT.setting ? "the setting is on" : (0, AT.b)(TT.packActive, TT.defaultOffForPacks) ? "the pack forces it" : TT.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${fT(TT.useWebGpu)} (${dT}); ${XT(wT)}; webgpu fallback ${null!==NT&&void 0!==NT?NT:"unset"}`
      }(TT, (0, rT.d)(), (0, YT.getWebGpuFallbackReason)()))
    }

    function sT(TT) {
      ET = TT, cT(lT(TT))
    }
    async function aT(TT, wT, dT, yT) {
      const rT = ++iT,
        xT = await async function(TT) {
          var wT, dT, yT, rT, xT;
          const [{
            shaderPackPage: YT,
            harnessShaderPackMode: GT
          }, {
            getShaderPackPolicy: oT
          }, {
            packRunsIn: VT,
            pagePackRunsIn: hT
          }] = await Promise.all([Promise.resolve().then((() => NT(5364))), NT.e(124).then((() => NT(53011))), NT.e(179).then((() => NT(53308)))]), mT = await YT.load();
          if ("none" === mT.status) return null;
          const WT = null !== (wT = GT()) && void 0 !== wT ? wT : oT(TT),
            BT = "active" === mT.status ? hT(mT.pack, WT) : VT(mT.variants, WT);
          return {
            text: `${"active"===mT.status?bT(mT.pack.name,void 0===mT.pack.builtIn?"active":`active (built in: ${mT.pack.builtIn})`,null!==(dT=null===(yT=mT.pack.variants)||void 0===yT?void 0:yT.length)&&void 0!==dT?dT:null):bT(null,`blocked (${mT.messageKey})`,null!==(rT=null===(xT=mT.variants)||void 0===xT?void 0:xT.length)&&void 0!==rT?rT:null)}; game policy ${WT}, runs in it ${BT?"yes":"no"}`,
            runs: BT
          }
        }(TT);
      if (null === xT) return void(eT.noPack() && cT(`join ${rT}: no shader pack on this page (further joins without one not logged)`));
      const YT = eT.join();
      if ("none" === YT) return;
      if ("cap" === YT) return void cT(`join ${rT}: further joins not logged`);
      const GT = function(TT) {
          switch (TT.status) {
            case "ok":
              return void 0 === TT.couldntRun ? "joined" : `joined without the pack: ${TT.couldntRun}`;
            case "Vd":
              return "Vd";
            case "failed":
              return `failed: ${TT.messageKey}`
          }
        }(wT),
        oT = ("ok" === wT.status ? wT.couldntRun : "failed" === wT.status ? wT.messageKey : void 0) === gT ? `; cause: ${yT()}` : "";
      "outcome" !== YT ? (cT(`join ${rT}: ${xT.text}`), xT.runs && (cT(`join ${rT}: needs WebGPU; ${dT()}`), cT(`join ${rT}: ${kT(KT())}`)), cT(`join ${rT}: ${GT}${oT}`)) : cT(`join ${rT}: ${GT}${oT}`)
    }

    function pT(TT, wT, NT) {
      var dT;
      const yT = null !== (dT = null === wT || void 0 === wT ? void 0 : wT.isRunning()) && void 0 !== dT && dT;
      return aT(TT, NT, (() => `Lite runtime ${null===wT?"no":"yes, running "+(yT?"yes":"no")}; ${XT((0,rT.d)())}`), (() => function(TT, wT, NT, dT) {
        if (null === TT) return "engine choice not seen";
        if (!TT.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (wT.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, AT.b)(TT.packActive, TT.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!wT.lossStopsPack) return (wT.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${UT(NT,dT)}`
      }(LT, KT(), "ios" === (0, YT.getOperatingSystem)(), PT())))
    }

    function nT(TT, wT, NT) {
      return aT(TT, null !== wT ? {
        status: "failed",
        messageKey: wT
      } : {
        status: "ok",
        couldntRun: null !== NT && void 0 !== NT ? NT : void 0
      }, (() => null === ET ? "pick not seen" : lT(ET)), (() => function(TT, wT, NT, dT) {
        var yT, rT, xT, YT;
        return null === TT ? "pick not seen" : "off_after_loss" === TT.reason ? `off after a loss, ${"pack"===TT.source?UT(NT,dT):`from ${null!==(YT=TT.source)&&void 0!==YT?YT:"none"}`}` : "not_requested" === TT.reason ? `not requested, from ${null!==(xT=TT.source)&&void 0!==xT?xT:"none"} (setting ${wT.setting?"on":"off"})` : `${null!==(yT=TT.reason)&&void 0!==yT?yT:"none"}, from ${null!==(rT=TT.source)&&void 0!==rT?rT:"none"}`
      }(ET, KT(), "ios" === (0, YT.getOperatingSystem)(), PT())))
    }

    function vT(TT, wT, NT) {
      const dT = eT.loss();
      if ("none" === dT) return;
      if ("cap" === dT) return void cT("further losses not logged");
      const yT = KT();
      cT(function(TT, wT, NT, dT) {
        return `loss (${TT}): ${wT}${null===NT?"":` ${uT(NT,MT)}`}; ${dT}`
      }(TT, wT, NT, `stored ${jT((0,WT.u)().now)}; holds ${yT.lossHolds?"yes":"no"}, stops packs ${yT.lossStopsPack?"yes":"no"}`))
    }
  },
  37251: (TT, wT, NT) => {
    function dT(TT, wT) {
      return TT && !wT
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  39749: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      e: () => yT
    });
    const dT = "renderer",
      yT = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);