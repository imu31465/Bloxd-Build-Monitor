export const id = 88;
export const ids = [88];
export const modules = {
  39748: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      noteJsEngine: () => MU,
      noteJsJoin: () => fU,
      noteWasmJoin: () => lU,
      noteWasmPick: () => XU,
      noteWebGpuLoss: () => OU,
      startWebGpuLossDebug: () => BU
    });
    var tU = FU(371),
      aU = FU(22),
      gU = FU(4561),
      pU = FU(4611),
      nU = FU(755),
      NU = FU(101),
      dU = FU(112),
      AU = FU(4569),
      oU = FU(34),
      WU = FU(126),
      KU = FU(349),
      xU = FU(359),
      LU = FU(741),
      eU = FU(4437),
      bU = FU(384),
      qU = FU(380),
      CU = FU(36646);
    const vU = 40,
      iU = 160;

    function sU(UU, uU) {
      return `"${(UU.length>uU?`${UU.slice(0,uU)}...`:UU).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function GU(UU) {
      return UU ? "yes" : "no"
    }

    function PU(UU) {
      var uU;
      const FU = UU.storedRenderer;
      return [`loss holds ${GU(UU.lossHolds)}`, `stops packs ${GU(UU.lossStopsPack)}`, `any loss ${GU(UU.anyLoss)}`, `old intel ${GU(UU.oldIntelDriver)}`, `few wasm memories ${GU(UU.fewWasmMemories)}`, `default off for packs ${GU(UU.defaultOffForPacks)}`, `default off reason ${null!==(uU=UU.defaultOffReason)&&void 0!==uU?uU:"none"}`, `setting ${UU.setting?"on":"off"} (stored ${null===UU.settingStored?"unset":UU.settingStored?"on":"off"})`, `renderer url ${null===UU.urlRenderer?"none":sU(UU.urlRenderer,12)}, stored ${null===FU||void 0===FU?"none":sU(String(FU),12)}`].join(", ")
    }

    function hU(UU) {
      if (null === UU) return "no renderer settled";
      const {
        requested: uU,
        choice: FU,
        source: tU,
        fallbackReason: aU
      } = UU;
      return `renderer requested ${uU}, runs ${FU}, from ${tU}${null===aU?"":`, fell back: ${sU(aU,80)}`}`
    }

    function EU(UU, uU) {
      return UU ? `stopping packs: iOS, ${null!==uU&&void 0!==uU?uU:1} losses in a row within a day` : "stopping packs"
    }

    function yU(UU) {
      var uU, FU, tU;
      return `pick (wasm): backend ${null!==(uU=UU.backend)&&void 0!==uU?uU:"none"}, webgpu fallback ${null!==(FU=UU.reason)&&void 0!==FU?FU:"none"}, from ${null!==(tU=UU.source)&&void 0!==tU?tU:"none"}, storage pull breaks ${GU(UU.storagePullBreaks)}; packs run ${GU("webgpu"===UU.backend)}, else ${UU.noWebGpu}`
    }

    function cU(UU, uU, FU) {
      return `pack ${null===UU?"(name not read)":sU(UU,vU)} ${uU}${null===FU?"":`, ${FU} variants`}`
    }
    const zU = "shaderPack:failedWebGpuOff",
      JU = new class {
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
    let SU = null,
      ZU = null,
      jU = 0;

    function QU(UU) {
      (0, eU.l)("webgpuloss", UU)
    }

    function rU() {
      return {
        lossHolds: (0, xU.E)(),
        lossStopsPack: (0, xU.N)(),
        anyLoss: (0, xU.m)(),
        oldIntelDriver: !0 === oU.g.getItem(WU.L),
        fewWasmMemories: (0, KU.g)(),
        defaultOffForPacks: aU.d.isWebGpuDefaultOff(),
        defaultOffReason: aU.d.webGpuDefaultOffReason(),
        settingStored: oU.g.getItem(tU.sc),
        setting: aU.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: dU.currentUrl.getSearchParam(AU.e),
        storedRenderer: oU.g.getItem(AU.g)
      }
    }

    function IU(UU) {
      return function(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === UU || void 0 === UU) return "none";
        if ("object" !== typeof UU) return `unreadable (${typeof UU})`;
        const aU = UU,
          gU = "number" === typeof aU.at ? aU.at : null,
          pU = ["browser " + (uU ? "this one" : "another"), null === gU ? "no time" : `set ${((FU-gU)/bU.i).toFixed(1)} h ago`, `losses ${"number"===typeof aU.losses?aU.losses:"unset (1)"}${null!==gU&&FU-gU<bU.g?", the last within a day":""}`, `first page ${"hidden"===aU.firstPage||"visible"===aU.firstPage?aU.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof aU.holdStep?aU.holdStep:"unset (1)"}${tU?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== aU.reason || void 0 !== aU.message) {
          const UU = "string" === typeof aU.reason ? sU(aU.reason, qU.d) : "no reason";
          pU.push(`cause ${UU} ${!0===aU.causeSent?"reported":"unreported"}`)
        }
        return pU.join(", ")
      }(UU, function(UU) {
        try {
          return "object" === typeof UU && null !== UU && UU.browser === (0, xU.j)()
        } catch {
          return !1
        }
      }(UU), Date.now(), "ios" === (0, NU.getOperatingSystem)())
    }

    function kU() {
      const UU = (0, xU.t)().now;
      return "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.losses) ? UU.losses : null
    }

    function BU() {
      const {
        atLoad: UU,
        now: uU,
        unreported: FU
      } = (0, xU.t)(), tU = JSON.stringify(UU) === JSON.stringify(uU) ? "oo" : `now ${IU(uU)}`;
      QU(`load (${nU.H?"wasm":"js"}, os ${(0,NU.getOperatingSystem)()}): stored loss ${IU(UU)}; ${tU}; cause kept apart ${function(UU,uU){if(null===UU||void 0===UU)return"none";const{reason:FU,at:tU}="object"===typeof UU?UU:{},aU="number"===typeof tU?`
        set $ {
          ((uU - tU) / bU.i).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof FU ? sU(FU, qU.d) : "no reason"
        }, $ {
          aU
        }
        `}((0,LU.j)(),Date.now())}; unreported ${function(UU,uU){if(null===UU||void 0===UU||"object"!==typeof UU)return"none";const FU=UU;return uU.map((UU=>`${UU} ${"number"===typeof FU[UU]?FU[UU]:0}`)).join(", ")}(FU,xU.f)}; webgpu_loss_page ${xU.G}`), QU(`load: ${PU(rU())}; pack expected ${(0,pU.i)(NU.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function MU(UU) {
      SU = UU, QU(function(UU, uU, FU) {
        const tU = UU.setting ? "the setting is on" : (0, CU.c)(UU.packActive, UU.defaultOffForPacks) ? "the pack forces it" : UU.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${GU(UU.useWebGpu)} (${tU}); ${hU(uU)}; webgpu fallback ${null!==FU&&void 0!==FU?FU:"unset"}`
      }(UU, (0, gU.i)(), (0, NU.getWebGpuFallbackReason)()))
    }

    function XU(UU) {
      ZU = UU, QU(yU(UU))
    }
    async function RU(UU, uU, tU, aU) {
      const gU = ++jU,
        pU = await async function(UU) {
          var uU, tU;
          const [{
            shaderPackPage: aU,
            harnessShaderPackMode: gU
          }, {
            getShaderPackPolicy: pU
          }, {
            packRunsIn: nU
          }] = await Promise.all([Promise.resolve().then((() => FU(4578))), FU.e(118).then((() => FU(54267))), FU.e(161).then((() => FU(56174)))]), NU = await aU.load();
          if ("none" === NU.status) return null;
          const dU = null !== (uU = gU()) && void 0 !== uU ? uU : pU(UU),
            AU = "active" === NU.status ? NU.pack.variants : NU.variants,
            oU = nU(AU, dU);
          return {
            text: `${"active"===NU.status?cU(NU.pack.name,"active",AU.length):cU(null,`blocked (${NU.messageKey})`,null!==(tU=null===AU||void 0===AU?void 0:AU.length)&&void 0!==tU?tU:null)}; game policy ${dU}, runs in it ${oU?"yes":"no"}`,
            runs: oU
          }
        }(UU);
      if (null === pU) return void(JU.noPack() && QU(`join ${gU}: no shader pack on this page (further joins without one not logged)`));
      const nU = JU.join();
      if ("none" === nU) return;
      if ("cap" === nU) return void QU(`join ${gU}: further joins not logged`);
      const NU = function(UU) {
          switch (UU.status) {
            case "ok":
              return void 0 === UU.couldntRun ? "joined" : `joined without the pack: ${UU.couldntRun}`;
            case "oU":
              return "oU";
            case "failed":
              return `failed: ${UU.messageKey}`
          }
        }(uU),
        dU = ("ok" === uU.status ? uU.couldntRun : "failed" === uU.status ? uU.messageKey : void 0) === zU ? `; cause: ${aU()}` : "";
      "outcome" !== nU ? (QU(`join ${gU}: ${pU.text}`), pU.runs && (QU(`join ${gU}: needs WebGPU; ${tU()}`), QU(`join ${gU}: ${PU(rU())}`)), QU(`join ${gU}: ${NU}${dU}`)) : QU(`join ${gU}: ${NU}${dU}`)
    }

    function fU(UU, uU, FU) {
      var tU;
      const aU = null !== (tU = null === uU || void 0 === uU ? void 0 : uU.isRunning()) && void 0 !== tU && tU;
      return RU(UU, FU, (() => `Lite runtime ${null===uU?"no":"yes, running "+(aU?"yes":"no")}; ${hU((0,gU.i)())}`), (() => function(UU, uU, FU, tU) {
        if (null === UU) return "engine choice not seen";
        if (!UU.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (uU.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, CU.c)(UU.packActive, UU.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!uU.lossStopsPack) return (uU.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${EU(FU,tU)}`
      }(SU, rU(), "ios" === (0, NU.getOperatingSystem)(), kU())))
    }

    function lU(UU, uU, FU) {
      return RU(UU, null !== uU ? {
        status: "failed",
        messageKey: uU
      } : {
        status: "ok",
        couldntRun: null !== FU && void 0 !== FU ? FU : void 0
      }, (() => null === ZU ? "pick not seen" : yU(ZU)), (() => function(UU, uU, FU, tU) {
        var aU, gU, pU, nU;
        return null === UU ? "pick not seen" : "off_after_loss" === UU.reason ? `off after a loss, ${"pack"===UU.source?EU(FU,tU):`from ${null!==(nU=UU.source)&&void 0!==nU?nU:"none"}`}` : "not_requested" === UU.reason ? `not requested, from ${null!==(pU=UU.source)&&void 0!==pU?pU:"none"} (setting ${uU.setting?"on":"off"})` : `${null!==(aU=UU.reason)&&void 0!==aU?aU:"none"}, from ${null!==(gU=UU.source)&&void 0!==gU?gU:"none"}`
      }(ZU, rU(), "ios" === (0, NU.getOperatingSystem)(), kU())))
    }

    function OU(UU, uU, FU) {
      const tU = JU.loss();
      if ("none" === tU) return;
      if ("cap" === tU) return void QU("further losses not logged");
      const aU = rU();
      QU(function(UU, uU, FU, tU) {
        return `loss (${UU}): ${uU}${null===FU?"":` ${sU(FU,iU)}`}; ${tU}`
      }(UU, uU, FU, `stored ${IU((0,xU.t)().now)}; holds ${aU.lossHolds?"yes":"no"}, stops packs ${aU.lossStopsPack?"yes":"no"}`))
    }
  },
  36646: (UU, uU, FU) => {
    function tU(UU, uU) {
      return UU && !uU
    }
    FU.d(uU, {
      c: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);