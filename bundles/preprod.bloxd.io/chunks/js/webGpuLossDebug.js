export const id = 85;
export const ids = [85];
export const modules = {
  38825: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      noteJsEngine: () => BF,
      noteJsJoin: () => eF,
      noteWasmJoin: () => GF,
      noteWasmPick: () => AF,
      noteWebGpuLoss: () => SF,
      startWebGpuLossDebug: () => nF
    });
    var HF = pF(344),
      oF = pF(20),
      vF = pF(4076),
      WF = pF(4117),
      tF = pF(691),
      KF = pF(84),
      zF = pF(95),
      CF = pF(4082),
      qF = pF(29),
      gF = pF(107),
      iF = pF(317),
      lF = pF(332),
      sF = pF(670),
      ZF = pF(4155),
      yF = pF(362),
      JF = pF(358),
      RF = pF(35956);
    const DF = 40,
      hF = 160;

    function bF(FF, jF) {
      return `"${(FF.length>jF?`${FF.slice(0,jF)}...`:FF).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function OF(FF) {
      return FF ? "yes" : "no"
    }

    function YF(FF) {
      var jF;
      const pF = FF.storedRenderer;
      return [`loss holds ${OF(FF.lossHolds)}`, `stops packs ${OF(FF.lossStopsPack)}`, `any loss ${OF(FF.anyLoss)}`, `old intel ${OF(FF.oldIntelDriver)}`, `few wasm memories ${OF(FF.fewWasmMemories)}`, `default off for packs ${OF(FF.defaultOffForPacks)}`, `default off reason ${null!==(jF=FF.defaultOffReason)&&void 0!==jF?jF:"none"}`, `setting ${FF.setting?"on":"off"} (stored ${null===FF.settingStored?"unset":FF.settingStored?"on":"off"})`, `renderer url ${null===FF.urlRenderer?"none":bF(FF.urlRenderer,12)}, stored ${null===pF||void 0===pF?"none":bF(String(pF),12)}`].join(", ")
    }

    function XF(FF) {
      if (null === FF) return "no renderer settled";
      const {
        requested: jF,
        choice: pF,
        source: HF,
        fallbackReason: oF
      } = FF;
      return `renderer requested ${jF}, runs ${pF}, from ${HF}${null===oF?"":`, fell back: ${bF(oF,80)}`}`
    }

    function QF(FF, jF) {
      return FF ? `stopping packs: iOS, ${null!==jF&&void 0!==jF?jF:1} losses in a row within a day` : "stopping packs"
    }

    function mF(FF) {
      var jF, pF, HF;
      return `pick (wasm): backend ${null!==(jF=FF.backend)&&void 0!==jF?jF:"none"}, webgpu fallback ${null!==(pF=FF.reason)&&void 0!==pF?pF:"none"}, from ${null!==(HF=FF.source)&&void 0!==HF?HF:"none"}, storage pull breaks ${OF(FF.storagePullBreaks)}; packs run ${OF("webgpu"===FF.backend)}, else ${FF.noWebGpu}`
    }

    function IF(FF, jF, pF) {
      return `pack ${null===FF?"(name not read)":bF(FF,DF)} ${jF}${null===pF?"":`, ${pF} variants`}`
    }
    const MF = "shaderPack:failedWebGpuOff",
      TF = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const FF = !this.noPackSaid;
          return this.noPackSaid = !0, FF
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let LF = null,
      xF = null,
      fF = 0;

    function aF(FF) {
      (0, ZF.m)("webgpuloss", FF)
    }

    function VF() {
      return {
        lossHolds: (0, lF.D)(),
        lossStopsPack: (0, lF.I)(),
        anyLoss: (0, lF.l)(),
        oldIntelDriver: !0 === qF.j.getItem(gF.P),
        fewWasmMemories: (0, iF.h)(),
        defaultOffForPacks: oF.e.isWebGpuDefaultOff(),
        defaultOffReason: oF.e.webGpuDefaultOffReason(),
        settingStored: qF.j.getItem(HF.mc),
        setting: oF.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: zF.currentUrl.getSearchParam(CF.b),
        storedRenderer: qF.j.getItem(CF.f)
      }
    }

    function EF(FF) {
      return function(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === FF || void 0 === FF) return "none";
        if ("object" !== typeof FF) return `unreadable (${typeof FF})`;
        const oF = FF,
          vF = "number" === typeof oF.at ? oF.at : null,
          WF = ["browser " + (jF ? "this one" : "another"), null === vF ? "no time" : `set ${((pF-vF)/yF.k).toFixed(1)} h ago`, `losses ${"number"===typeof oF.losses?oF.losses:"unset (1)"}${null!==vF&&pF-vF<yF.h?", the last within a day":""}`, `first page ${"hidden"===oF.firstPage||"visible"===oF.firstPage?oF.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof oF.holdStep?oF.holdStep:"unset (1)"}${HF?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== oF.reason || void 0 !== oF.message) {
          const FF = "string" === typeof oF.reason ? bF(oF.reason, JF.e) : "no reason";
          WF.push(`cause ${FF} ${!0===oF.causeSent?"reported":"unreported"}`)
        }
        return WF.join(", ")
      }(FF, function(FF) {
        try {
          return "object" === typeof FF && null !== FF && FF.browser === (0, lF.j)()
        } catch {
          return !1
        }
      }(FF), Date.now(), "ios" === (0, KF.getOperatingSystem)())
    }

    function dF() {
      const FF = (0, lF.u)().now;
      return "number" === typeof(null === FF || void 0 === FF ? void 0 : FF.losses) ? FF.losses : null
    }

    function nF() {
      const {
        atLoad: FF,
        now: jF,
        unreported: pF
      } = (0, lF.u)(), HF = JSON.stringify(FF) === JSON.stringify(jF) ? "Wq" : `now ${EF(jF)}`;
      aF(`load (${tF.G?"wasm":"js"}, os ${(0,KF.getOperatingSystem)()}): stored loss ${EF(FF)}; ${HF}; cause kept apart ${function(FF,jF){if(null===FF||void 0===FF)return"none";const{reason:pF,at:HF}="object"===typeof FF?FF:{},oF="number"===typeof HF?`
        set $ {
          ((jF - HF) / yF.k).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof pF ? bF(pF, JF.e) : "no reason"
        }, $ {
          oF
        }
        `}((0,sF.i)(),Date.now())}; unreported ${function(FF,jF){if(null===FF||void 0===FF||"object"!==typeof FF)return"none";const pF=FF;return jF.map((FF=>`${FF} ${"number"===typeof pF[FF]?pF[FF]:0}`)).join(", ")}(pF,lF.f)}; webgpu_loss_page ${lF.E}`), aF(`load: ${YF(VF())}; pack expected ${(0,WF.d)(KF.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function BF(FF) {
      LF = FF, aF(function(FF, jF, pF) {
        const HF = FF.setting ? "the setting is on" : (0, RF.b)(FF.packActive, FF.defaultOffForPacks) ? "the pack forces it" : FF.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${OF(FF.useWebGpu)} (${HF}); ${XF(jF)}; webgpu fallback ${null!==pF&&void 0!==pF?pF:"unset"}`
      }(FF, (0, vF.h)(), (0, KF.getWebGpuFallbackReason)()))
    }

    function AF(FF) {
      xF = FF, aF(mF(FF))
    }
    async function UF(FF, jF, HF, oF) {
      const vF = ++fF,
        WF = await async function(FF) {
          var jF, HF;
          const [{
            shaderPackPage: oF,
            harnessShaderPackMode: vF
          }, {
            getShaderPackPolicy: WF
          }, {
            packRunsIn: tF
          }] = await Promise.all([Promise.resolve().then((() => pF(4088))), pF.e(114).then((() => pF(53026))), pF.e(161).then((() => pF(54642)))]), KF = await oF.load();
          if ("none" === KF.status) return null;
          const zF = null !== (jF = vF()) && void 0 !== jF ? jF : WF(FF),
            CF = "active" === KF.status ? KF.pack.variants : KF.variants,
            qF = tF(CF, zF);
          return {
            text: `${"active"===KF.status?IF(KF.pack.name,"active",CF.length):IF(null,`blocked (${KF.messageKey})`,null!==(HF=null===CF||void 0===CF?void 0:CF.length)&&void 0!==HF?HF:null)}; game policy ${zF}, runs in it ${qF?"yes":"no"}`,
            runs: qF
          }
        }(FF);
      if (null === WF) return void(TF.noPack() && aF(`join ${vF}: no shader pack on this page (further joins without one not logged)`));
      const tF = TF.join();
      if ("none" === tF) return;
      if ("cap" === tF) return void aF(`join ${vF}: further joins not logged`);
      const KF = function(FF) {
          switch (FF.status) {
            case "ok":
              return void 0 === FF.couldntRun ? "joined" : `joined without the pack: ${FF.couldntRun}`;
            case "xF":
              return "xF";
            case "failed":
              return `failed: ${FF.messageKey}`
          }
        }(jF),
        zF = ("ok" === jF.status ? jF.couldntRun : "failed" === jF.status ? jF.messageKey : void 0) === MF ? `; cause: ${oF()}` : "";
      "outcome" !== tF ? (aF(`join ${vF}: ${WF.text}`), WF.runs && (aF(`join ${vF}: needs WebGPU; ${HF()}`), aF(`join ${vF}: ${YF(VF())}`)), aF(`join ${vF}: ${KF}${zF}`)) : aF(`join ${vF}: ${KF}${zF}`)
    }

    function eF(FF, jF, pF) {
      var HF;
      const oF = null !== (HF = null === jF || void 0 === jF ? void 0 : jF.isRunning()) && void 0 !== HF && HF;
      return UF(FF, pF, (() => `Lite runtime ${null===jF?"no":"yes, running "+(oF?"yes":"no")}; ${XF((0,vF.h)())}`), (() => function(FF, jF, pF, HF) {
        if (null === FF) return "engine choice not seen";
        if (!FF.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (jF.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, RF.b)(FF.packActive, FF.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!jF.lossStopsPack) return (jF.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${QF(pF,HF)}`
      }(LF, VF(), "ios" === (0, KF.getOperatingSystem)(), dF())))
    }

    function GF(FF, jF, pF) {
      return UF(FF, null !== jF ? {
        status: "failed",
        messageKey: jF
      } : {
        status: "ok",
        couldntRun: null !== pF && void 0 !== pF ? pF : void 0
      }, (() => null === xF ? "pick not seen" : mF(xF)), (() => function(FF, jF, pF, HF) {
        var oF, vF, WF, tF;
        return null === FF ? "pick not seen" : "off_after_loss" === FF.reason ? `off after a loss, ${"pack"===FF.source?QF(pF,HF):`from ${null!==(tF=FF.source)&&void 0!==tF?tF:"none"}`}` : "not_requested" === FF.reason ? `not requested, from ${null!==(WF=FF.source)&&void 0!==WF?WF:"none"} (setting ${jF.setting?"on":"off"})` : `${null!==(oF=FF.reason)&&void 0!==oF?oF:"none"}, from ${null!==(vF=FF.source)&&void 0!==vF?vF:"none"}`
      }(xF, VF(), "ios" === (0, KF.getOperatingSystem)(), dF())))
    }

    function SF(FF, jF, pF) {
      const HF = TF.loss();
      if ("none" === HF) return;
      if ("cap" === HF) return void aF("further losses not logged");
      const oF = VF();
      aF(function(FF, jF, pF, HF) {
        return `loss (${FF}): ${jF}${null===pF?"":` ${bF(pF,hF)}`}; ${HF}`
      }(FF, jF, pF, `stored ${EF((0,lF.u)().now)}; holds ${oF.lossHolds?"yes":"no"}, stops packs ${oF.lossStopsPack?"yes":"no"}`))
    }
  },
  35956: (FF, jF, pF) => {
    function HF(FF, jF) {
      return FF && !jF
    }
    pF.d(jF, {
      b: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);