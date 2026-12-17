export const id = 98;
export const ids = [98];
export const modules = {
  42101: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      noteJsEngine: () => gU,
      noteJsJoin: () => mU,
      noteWasmJoin: () => kU,
      noteWasmPick: () => QU,
      noteWebGpuLoss: () => sU,
      startWebGpuLossDebug: () => iU
    });
    var nU = eU(460),
      FU = eU(15),
      OU = eU(5820),
      pU = eU(5874),
      KU = eU(113),
      TU = eU(123),
      wU = eU(41811),
      qU = eU(32),
      uU = eU(823),
      AU = eU(843),
      lU = eU(839),
      JU = eU(1028),
      WU = eU(1032),
      aU = eU(1056),
      zU = eU(1731),
      fU = eU(474),
      tU = eU(1047),
      HU = eU(39282);
    const DU = 40,
      RU = 160;

    function LU(UU, jU) {
      return `"${(UU.length>jU?`${UU.slice(0,jU)}...`:UU).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function SU(UU) {
      return UU ? "yes" : "no"
    }

    function cU(UU) {
      var jU, eU;
      const nU = UU.storedRenderer;
      return [`loss holds ${SU(UU.lossHolds)}`, `stops packs ${SU(UU.lossStopsPack)}`, `any loss ${SU(UU.anyLoss)}`, `old intel ${SU(UU.oldIntelDriver)}`, `few wasm memories ${SU(UU.fewWasmMemories)}`, `default off for packs ${SU(UU.defaultOffForPacks)}`, `default off reason ${null!==(jU=UU.defaultOffReason)&&void 0!==jU?jU:"none"}`, `setting ${UU.setting?"on":"off"} (stored ${null===UU.settingStored?"unset":UU.settingStored?"on":"off"})`, `renderer url ${null===UU.urlRenderer?"none":LU(UU.urlRenderer,12)}, stored ${null===nU||void 0===nU?"none":LU(String(nU),12)}`, `old intel arm ${UU.oldIntelArm.arm} (seen ${SU(UU.oldIntelArm.seen)}, check ${null!==(eU=UU.oldIntelArm.check)&&void 0!==eU?eU:"none"})`].join(", ")
    }

    function NU(UU) {
      if (null === UU) return "no renderer settled";
      const {
        requested: jU,
        choice: eU,
        source: nU,
        fallbackReason: FU
      } = UU;
      return `renderer requested ${jU}, runs ${eU}, from ${nU}${null===FU?"":`, fell back: ${LU(FU,80)}`}`
    }

    function XU(UU, jU) {
      return UU ? `stopping packs: iOS, ${null!==jU&&void 0!==jU?jU:1} losses in a row within a day` : "stopping packs"
    }

    function oU(UU) {
      var jU, eU, nU;
      return `pick (wasm): backend ${null!==(jU=UU.backend)&&void 0!==jU?jU:"none"}, webgpu fallback ${null!==(eU=UU.reason)&&void 0!==eU?eU:"none"}, from ${null!==(nU=UU.source)&&void 0!==nU?nU:"none"}, storage pull breaks ${SU(UU.storagePullBreaks)}; packs run ${SU("webgpu"===UU.backend)}, else ${UU.noWebGpu}`
    }

    function EU(UU, jU, eU) {
      return `pack ${null===UU?"(name not read)":LU(UU,DU)} ${jU}${null===eU?"":`, ${eU} variants`}`
    }
    const BU = "shaderPack:failedWebGpuOff",
      ZU = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const UU = !this.noPackSaid;
          return this.noPackSaid = !0, UU
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let rU = null,
      YU = null,
      IU = 0;

    function GU(UU) {
      (0, zU.h)("webgpuloss", UU)
    }

    function hU() {
      return {
        lossHolds: (0, WU.J)(),
        lossStopsPack: (0, WU.P)(),
        anyLoss: (0, WU.k)(),
        oldIntelDriver: !0 === qU.g.getItem(uU.V),
        oldIntelArm: {
          seen: (0, lU.w)(),
          arm: AU.c.old_intel_webgpu_v1,
          check: (0, lU.o)()
        },
        fewWasmMemories: (0, JU.d)(),
        defaultOffForPacks: FU.e.isWebGpuDefaultOff(),
        defaultOffReason: FU.e.webGpuDefaultOffReason(),
        settingStored: qU.g.getItem(nU.wc),
        setting: FU.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: TU.currentUrl.getSearchParam(wU.b),
        storedRenderer: qU.g.getItem(wU.e)
      }
    }

    function VU(UU) {
      return function(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === UU || void 0 === UU) return "none";
        if ("object" !== typeof UU) return `unreadable (${typeof UU})`;
        const FU = UU,
          OU = "number" === typeof FU.at ? FU.at : null,
          pU = ["browser " + (jU ? "this one" : "another"), null === OU ? "no time" : `set ${((eU-OU)/fU.k).toFixed(1)} h ago`, `losses ${"number"===typeof FU.losses?FU.losses:"unset (1)"}${null!==OU&&eU-OU<fU.i?", the last within a day":""}`, `first page ${"hidden"===FU.firstPage||"visible"===FU.firstPage?FU.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof FU.holdStep?FU.holdStep:"unset (1)"}${nU?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== FU.reason || void 0 !== FU.message) {
          const UU = "string" === typeof FU.reason ? LU(FU.reason, tU.b) : "no reason";
          pU.push(`cause ${UU} ${!0===FU.causeSent?"reported":"unreported"}`)
        }
        return pU.join(", ")
      }(UU, function(UU) {
        try {
          return "object" === typeof UU && null !== UU && UU.browser === (0, WU.g)()
        } catch {
          return !1
        }
      }(UU), Date.now(), "ios" === (0, KU.getOperatingSystem)())
    }

    function yU() {
      const UU = (0, WU.u)().now;
      return "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.losses) ? UU.losses : null
    }

    function iU() {
      const {
        atLoad: UU,
        now: jU,
        unreported: eU
      } = (0, WU.u)(), nU = JSON.stringify(UU) === JSON.stringify(jU) ? "Wu" : `now ${VU(jU)}`;
      GU(`load (wasm, os ${(0,KU.getOperatingSystem)()}): stored loss ${VU(UU)}; ${nU}; cause kept apart ${function(UU,jU){if(null===UU||void 0===UU)return"none";const{reason:eU,at:nU}="object"===typeof UU?UU:{},FU="number"===typeof nU?`
        set $ {
          ((jU - nU) / fU.k).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof eU ? LU(eU, tU.b) : "no reason"
        }, $ {
          FU
        }
        `}((0,aU.g)(),Date.now())}; unreported ${function(UU,jU){if(null===UU||void 0===UU||"object"!==typeof UU)return"none";const eU=UU;return jU.map((UU=>`${UU} ${"number"===typeof eU[UU]?eU[UU]:0}`)).join(", ")}(eU,WU.f)}; webgpu_loss_page ${WU.M}`), GU(`load: ${cU(hU())}; pack expected ${(0,pU.d)(KU.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function gU(UU) {
      rU = UU, GU(function(UU, jU, eU) {
        const nU = UU.setting ? "the setting is on" : (0, HU.e)(UU.packActive, UU.defaultOffForPacks) ? "the pack forces it" : UU.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${SU(UU.useWebGpu)} (${nU}); ${NU(jU)}; webgpu fallback ${null!==eU&&void 0!==eU?eU:"unset"}`
      }(UU, (0, OU.b)(), (0, KU.getWebGpuFallbackReason)()))
    }

    function QU(UU) {
      YU = UU, GU(oU(UU))
    }
    async function CU(UU, jU, nU, FU) {
      const OU = ++IU,
        pU = await async function(UU) {
          var jU, nU, FU, OU, pU;
          const [{
            shaderPackPage: KU,
            harnessShaderPackMode: TU
          }, {
            getShaderPackPolicy: wU
          }, {
            packRunsIn: qU,
            pagePackRunsIn: uU
          }] = await Promise.all([Promise.resolve().then((() => eU(5825))), eU.e(331).then((() => eU(55672))), eU.e(201).then((() => eU(55686)))]), AU = await KU.load();
          if ("none" === AU.status) return null;
          const lU = null !== (jU = TU()) && void 0 !== jU ? jU : wU(UU),
            JU = "active" === AU.status ? uU(AU.pack, lU) : qU(AU.variants, lU);
          return {
            text: `${"active"===AU.status?EU(AU.pack.name,void 0===AU.pack.builtIn?"active":`active (built in: ${AU.pack.builtIn})`,null!==(nU=null===(FU=AU.pack.variants)||void 0===FU?void 0:FU.length)&&void 0!==nU?nU:null):EU(null,`blocked (${AU.messageKey})`,null!==(OU=null===(pU=AU.variants)||void 0===pU?void 0:pU.length)&&void 0!==OU?OU:null)}; game policy ${lU}, runs in it ${JU?"yes":"no"}`,
            runs: JU
          }
        }(UU);
      if (null === pU) return void(ZU.noPack() && GU(`join ${OU}: no shader pack on this page (further joins without one not logged)`));
      const KU = ZU.join();
      if ("none" === KU) return;
      if ("cap" === KU) return void GU(`join ${OU}: further joins not logged`);
      const TU = function(UU) {
          switch (UU.status) {
            case "ok":
              return void 0 === UU.couldntRun ? "joined" : `joined without the pack: ${UU.couldntRun}`;
            case "ZU":
              return "ZU";
            case "failed":
              return `failed: ${UU.messageKey}`
          }
        }(jU),
        wU = ("ok" === jU.status ? jU.couldntRun : "failed" === jU.status ? jU.messageKey : void 0) === BU ? `; cause: ${FU()}` : "";
      "outcome" !== KU ? (GU(`join ${OU}: ${pU.text}`), pU.runs && (GU(`join ${OU}: needs WebGPU; ${nU()}`), GU(`join ${OU}: ${cU(hU())}`)), GU(`join ${OU}: ${TU}${wU}`)) : GU(`join ${OU}: ${TU}${wU}`)
    }

    function mU(UU, jU, eU) {
      var nU;
      const FU = null !== (nU = null === jU || void 0 === jU ? void 0 : jU.isRunning()) && void 0 !== nU && nU;
      return CU(UU, eU, (() => `Lite runtime ${null===jU?"no":"yes, running "+(FU?"yes":"no")}; ${NU((0,OU.b)())}`), (() => function(UU, jU, eU, nU) {
        if (null === UU) return "engine choice not seen";
        if (!UU.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (jU.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, HU.e)(UU.packActive, UU.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!jU.lossStopsPack) return (jU.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${XU(eU,nU)}`
      }(rU, hU(), "ios" === (0, KU.getOperatingSystem)(), yU())))
    }

    function kU(UU, jU, eU) {
      return CU(UU, null !== jU ? {
        status: "failed",
        messageKey: jU
      } : {
        status: "ok",
        couldntRun: null !== eU && void 0 !== eU ? eU : void 0
      }, (() => null === YU ? "pick not seen" : oU(YU)), (() => function(UU, jU, eU, nU) {
        var FU, OU, pU, KU;
        return null === UU ? "pick not seen" : "off_after_loss" === UU.reason ? `off after a loss, ${"pack"===UU.source?XU(eU,nU):`from ${null!==(KU=UU.source)&&void 0!==KU?KU:"none"}`}` : "not_requested" === UU.reason ? `not requested, from ${null!==(pU=UU.source)&&void 0!==pU?pU:"none"} (setting ${jU.setting?"on":"off"})` : `${null!==(FU=UU.reason)&&void 0!==FU?FU:"none"}, from ${null!==(OU=UU.source)&&void 0!==OU?OU:"none"}`
      }(YU, hU(), "ios" === (0, KU.getOperatingSystem)(), yU())))
    }

    function sU(UU, jU, eU) {
      const nU = ZU.loss();
      if ("none" === nU) return;
      if ("cap" === nU) return void GU("further losses not logged");
      const FU = hU();
      GU(function(UU, jU, eU, nU) {
        return `loss (${UU}): ${jU}${null===eU?"":` ${LU(eU,RU)}`}; ${nU}`
      }(UU, jU, eU, `stored ${VU((0,WU.u)().now)}; holds ${FU.lossHolds?"yes":"no"}, stops packs ${FU.lossStopsPack?"yes":"no"}`))
    }
  },
  39282: (UU, jU, eU) => {
    function nU(UU, jU) {
      return UU && !jU
    }
    eU.d(jU, {
      e: () => nU
    })
  },
  41811: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      e: () => FU
    });
    const nU = "renderer",
      FU = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);