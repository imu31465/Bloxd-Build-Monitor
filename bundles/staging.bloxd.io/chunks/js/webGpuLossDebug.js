export const id = 90;
export const ids = [90];
export const modules = {
  40425: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      noteJsEngine: () => kN,
      noteJsJoin: () => lN,
      noteWasmJoin: () => xN,
      noteWasmPick: () => UN,
      noteWebGpuLoss: () => aN,
      startWebGpuLossDebug: () => SN
    });
    var tN = eN(435),
      ON = eN(21),
      VN = eN(5264),
      uN = eN(5295),
      KN = eN(1060),
      HN = eN(125),
      FN = eN(133),
      fN = eN(5272),
      rN = eN(40),
      dN = eN(796),
      LN = eN(997),
      BN = eN(1010),
      jN = eN(1038),
      TN = eN(2892),
      hN = eN(448),
      RN = eN(1024),
      XN = eN(37321);
    const YN = 40,
      gN = 160;

    function JN(NN, nN) {
      return `"${(NN.length>nN?`${NN.slice(0,nN)}...`:NN).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function iN(NN) {
      return NN ? "yes" : "no"
    }

    function wN(NN) {
      var nN;
      const eN = NN.storedRenderer;
      return [`loss holds ${iN(NN.lossHolds)}`, `stops packs ${iN(NN.lossStopsPack)}`, `any loss ${iN(NN.anyLoss)}`, `old intel ${iN(NN.oldIntelDriver)}`, `few wasm memories ${iN(NN.fewWasmMemories)}`, `default off for packs ${iN(NN.defaultOffForPacks)}`, `default off reason ${null!==(nN=NN.defaultOffReason)&&void 0!==nN?nN:"none"}`, `setting ${NN.setting?"on":"off"} (stored ${null===NN.settingStored?"unset":NN.settingStored?"on":"off"})`, `renderer url ${null===NN.urlRenderer?"none":JN(NN.urlRenderer,12)}, stored ${null===eN||void 0===eN?"none":JN(String(eN),12)}`].join(", ")
    }

    function ZN(NN) {
      if (null === NN) return "no renderer settled";
      const {
        requested: nN,
        choice: eN,
        source: tN,
        fallbackReason: ON
      } = NN;
      return `renderer requested ${nN}, runs ${eN}, from ${tN}${null===ON?"":`, fell back: ${JN(ON,80)}`}`
    }

    function bN(NN, nN) {
      return NN ? `stopping packs: iOS, ${null!==nN&&void 0!==nN?nN:1} losses in a row within a day` : "stopping packs"
    }

    function GN(NN) {
      var nN, eN, tN;
      return `pick (wasm): backend ${null!==(nN=NN.backend)&&void 0!==nN?nN:"none"}, webgpu fallback ${null!==(eN=NN.reason)&&void 0!==eN?eN:"none"}, from ${null!==(tN=NN.source)&&void 0!==tN?tN:"none"}, storage pull breaks ${iN(NN.storagePullBreaks)}; packs run ${iN("webgpu"===NN.backend)}, else ${NN.noWebGpu}`
    }

    function sN(NN, nN, eN) {
      return `pack ${null===NN?"(name not read)":JN(NN,YN)} ${nN}${null===eN?"":`, ${eN} variants`}`
    }
    const cN = "shaderPack:failedWebGpuOff",
      oN = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const NN = !this.noPackSaid;
          return this.noPackSaid = !0, NN
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let yN = null,
      CN = null,
      MN = 0;

    function DN(NN) {
      (0, TN.l)("webgpuloss", NN)
    }

    function pN() {
      return {
        lossHolds: (0, BN.C)(),
        lossStopsPack: (0, BN.I)(),
        anyLoss: (0, BN.k)(),
        oldIntelDriver: !0 === rN.h.getItem(dN.G),
        fewWasmMemories: (0, LN.h)(),
        defaultOffForPacks: ON.d.isWebGpuDefaultOff(),
        defaultOffReason: ON.d.webGpuDefaultOffReason(),
        settingStored: rN.h.getItem(tN.nc),
        setting: ON.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: FN.currentUrl.getSearchParam(fN.e),
        storedRenderer: rN.h.getItem(fN.f)
      }
    }

    function vN(NN) {
      return function(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === NN || void 0 === NN) return "none";
        if ("object" !== typeof NN) return `unreadable (${typeof NN})`;
        const ON = NN,
          VN = "number" === typeof ON.at ? ON.at : null,
          uN = ["browser " + (nN ? "this one" : "another"), null === VN ? "no time" : `set ${((eN-VN)/hN.l).toFixed(1)} h ago`, `losses ${"number"===typeof ON.losses?ON.losses:"unset (1)"}${null!==VN&&eN-VN<hN.j?", the last within a day":""}`, `first page ${"hidden"===ON.firstPage||"visible"===ON.firstPage?ON.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof ON.holdStep?ON.holdStep:"unset (1)"}${tN?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== ON.reason || void 0 !== ON.message) {
          const NN = "string" === typeof ON.reason ? JN(ON.reason, RN.c) : "no reason";
          uN.push(`cause ${NN} ${!0===ON.causeSent?"reported":"unreported"}`)
        }
        return uN.join(", ")
      }(NN, function(NN) {
        try {
          return "object" === typeof NN && null !== NN && NN.browser === (0, BN.i)()
        } catch {
          return !1
        }
      }(NN), Date.now(), "ios" === (0, HN.getOperatingSystem)())
    }

    function IN() {
      const NN = (0, BN.r)().now;
      return "number" === typeof(null === NN || void 0 === NN ? void 0 : NN.losses) ? NN.losses : null
    }

    function SN() {
      const {
        atLoad: NN,
        now: nN,
        unreported: eN
      } = (0, BN.r)(), tN = JSON.stringify(NN) === JSON.stringify(nN) ? "jr" : `now ${vN(nN)}`;
      DN(`load (${KN.F?"wasm":"js"}, os ${(0,HN.getOperatingSystem)()}): stored loss ${vN(NN)}; ${tN}; cause kept apart ${function(NN,nN){if(null===NN||void 0===NN)return"none";const{reason:eN,at:tN}="object"===typeof NN?NN:{},ON="number"===typeof tN?`
        set $ {
          ((nN - tN) / hN.l).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof eN ? JN(eN, RN.c) : "no reason"
        }, $ {
          ON
        }
        `}((0,jN.i)(),Date.now())}; unreported ${function(NN,nN){if(null===NN||void 0===NN||"object"!==typeof NN)return"none";const eN=NN;return nN.map((NN=>`${NN} ${"number"===typeof eN[NN]?eN[NN]:0}`)).join(", ")}(eN,BN.e)}; webgpu_loss_page ${BN.E}`), DN(`load: ${wN(pN())}; pack expected ${(0,uN.h)(HN.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function kN(NN) {
      yN = NN, DN(function(NN, nN, eN) {
        const tN = NN.setting ? "the setting is on" : (0, XN.b)(NN.packActive, NN.defaultOffForPacks) ? "the pack forces it" : NN.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${iN(NN.useWebGpu)} (${tN}); ${ZN(nN)}; webgpu fallback ${null!==eN&&void 0!==eN?eN:"unset"}`
      }(NN, (0, VN.j)(), (0, HN.getWebGpuFallbackReason)()))
    }

    function UN(NN) {
      CN = NN, DN(GN(NN))
    }
    async function QN(NN, nN, tN, ON) {
      const VN = ++MN,
        uN = await async function(NN) {
          var nN, tN;
          const [{
            shaderPackPage: ON,
            harnessShaderPackMode: VN
          }, {
            getShaderPackPolicy: uN
          }, {
            packRunsIn: KN
          }] = await Promise.all([Promise.resolve().then((() => eN(5279))), eN.e(122).then((() => eN(55351))), eN.e(166).then((() => eN(57338)))]), HN = await ON.load();
          if ("none" === HN.status) return null;
          const FN = null !== (nN = VN()) && void 0 !== nN ? nN : uN(NN),
            fN = "active" === HN.status ? HN.pack.variants : HN.variants,
            rN = KN(fN, FN);
          return {
            text: `${"active"===HN.status?sN(HN.pack.name,"active",fN.length):sN(null,`blocked (${HN.messageKey})`,null!==(tN=null===fN||void 0===fN?void 0:fN.length)&&void 0!==tN?tN:null)}; game policy ${FN}, runs in it ${rN?"yes":"no"}`,
            runs: rN
          }
        }(NN);
      if (null === uN) return void(oN.noPack() && DN(`join ${VN}: no shader pack on this page (further joins without one not logged)`));
      const KN = oN.join();
      if ("none" === KN) return;
      if ("cap" === KN) return void DN(`join ${VN}: further joins not logged`);
      const HN = function(NN) {
          switch (NN.status) {
            case "ok":
              return void 0 === NN.couldntRun ? "joined" : `joined without the pack: ${NN.couldntRun}`;
            case "HV":
              return "HV";
            case "failed":
              return `failed: ${NN.messageKey}`
          }
        }(nN),
        FN = ("ok" === nN.status ? nN.couldntRun : "failed" === nN.status ? nN.messageKey : void 0) === cN ? `; cause: ${ON()}` : "";
      "outcome" !== KN ? (DN(`join ${VN}: ${uN.text}`), uN.runs && (DN(`join ${VN}: needs WebGPU; ${tN()}`), DN(`join ${VN}: ${wN(pN())}`)), DN(`join ${VN}: ${HN}${FN}`)) : DN(`join ${VN}: ${HN}${FN}`)
    }

    function lN(NN, nN, eN) {
      var tN;
      const ON = null !== (tN = null === nN || void 0 === nN ? void 0 : nN.isRunning()) && void 0 !== tN && tN;
      return QN(NN, eN, (() => `Lite runtime ${null===nN?"no":"yes, running "+(ON?"yes":"no")}; ${ZN((0,VN.j)())}`), (() => function(NN, nN, eN, tN) {
        if (null === NN) return "engine choice not seen";
        if (!NN.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (nN.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, XN.b)(NN.packActive, NN.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!nN.lossStopsPack) return (nN.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${bN(eN,tN)}`
      }(yN, pN(), "ios" === (0, HN.getOperatingSystem)(), IN())))
    }

    function xN(NN, nN, eN) {
      return QN(NN, null !== nN ? {
        status: "failed",
        messageKey: nN
      } : {
        status: "ok",
        couldntRun: null !== eN && void 0 !== eN ? eN : void 0
      }, (() => null === CN ? "pick not seen" : GN(CN)), (() => function(NN, nN, eN, tN) {
        var ON, VN, uN, KN;
        return null === NN ? "pick not seen" : "off_after_loss" === NN.reason ? `off after a loss, ${"pack"===NN.source?bN(eN,tN):`from ${null!==(KN=NN.source)&&void 0!==KN?KN:"none"}`}` : "not_requested" === NN.reason ? `not requested, from ${null!==(uN=NN.source)&&void 0!==uN?uN:"none"} (setting ${nN.setting?"on":"off"})` : `${null!==(ON=NN.reason)&&void 0!==ON?ON:"none"}, from ${null!==(VN=NN.source)&&void 0!==VN?VN:"none"}`
      }(CN, pN(), "ios" === (0, HN.getOperatingSystem)(), IN())))
    }

    function aN(NN, nN, eN) {
      const tN = oN.loss();
      if ("none" === tN) return;
      if ("cap" === tN) return void DN("further losses not logged");
      const ON = pN();
      DN(function(NN, nN, eN, tN) {
        return `loss (${NN}): ${nN}${null===eN?"":` ${JN(eN,gN)}`}; ${tN}`
      }(NN, nN, eN, `stored ${vN((0,BN.r)().now)}; holds ${ON.lossHolds?"yes":"no"}, stops packs ${ON.lossStopsPack?"yes":"no"}`))
    }
  },
  37321: (NN, nN, eN) => {
    function tN(NN, nN) {
      return NN && !nN
    }
    eN.d(nN, {
      b: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);