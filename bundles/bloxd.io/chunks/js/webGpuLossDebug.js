export const id = 93;
export const ids = [93];
export const modules = {
  41030: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      noteJsEngine: () => xO,
      noteJsJoin: () => YO,
      noteWasmJoin: () => XO,
      noteWasmPick: () => NO,
      noteWebGpuLoss: () => aO,
      startWebGpuLossDebug: () => qO
    });
    var kO = EO(399),
      LO = EO(21),
      zO = EO(5339),
      nO = EO(5402),
      dO = EO(92),
      BO = EO(104),
      HO = EO(40661),
      QO = EO(32),
      hO = EO(725),
      VO = EO(910),
      tO = EO(922),
      gO = EO(948),
      wO = EO(1527),
      bO = EO(404),
      DO = EO(937),
      UO = EO(37890);
    const RO = 40,
      KO = 160;

    function cO(OO, yO) {
      return `"${(OO.length>yO?`${OO.slice(0,yO)}...`:OO).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function FO(OO) {
      return OO ? "yes" : "no"
    }

    function fO(OO) {
      var yO;
      const EO = OO.storedRenderer;
      return [`loss holds ${FO(OO.lossHolds)}`, `stops packs ${FO(OO.lossStopsPack)}`, `any loss ${FO(OO.anyLoss)}`, `old intel ${FO(OO.oldIntelDriver)}`, `few wasm memories ${FO(OO.fewWasmMemories)}`, `default off for packs ${FO(OO.defaultOffForPacks)}`, `default off reason ${null!==(yO=OO.defaultOffReason)&&void 0!==yO?yO:"none"}`, `setting ${OO.setting?"on":"off"} (stored ${null===OO.settingStored?"unset":OO.settingStored?"on":"off"})`, `renderer url ${null===OO.urlRenderer?"none":cO(OO.urlRenderer,12)}, stored ${null===EO||void 0===EO?"none":cO(String(EO),12)}`].join(", ")
    }

    function GO(OO) {
      if (null === OO) return "no renderer settled";
      const {
        requested: yO,
        choice: EO,
        source: kO,
        fallbackReason: LO
      } = OO;
      return `renderer requested ${yO}, runs ${EO}, from ${kO}${null===LO?"":`, fell back: ${cO(LO,80)}`}`
    }

    function ZO(OO, yO) {
      return OO ? `stopping packs: iOS, ${null!==yO&&void 0!==yO?yO:1} losses in a row within a day` : "stopping packs"
    }

    function vO(OO) {
      var yO, EO, kO;
      return `pick (wasm): backend ${null!==(yO=OO.backend)&&void 0!==yO?yO:"none"}, webgpu fallback ${null!==(EO=OO.reason)&&void 0!==EO?EO:"none"}, from ${null!==(kO=OO.source)&&void 0!==kO?kO:"none"}, storage pull breaks ${FO(OO.storagePullBreaks)}; packs run ${FO("webgpu"===OO.backend)}, else ${OO.noWebGpu}`
    }

    function JO(OO, yO, EO) {
      return `pack ${null===OO?"(name not read)":cO(OO,RO)} ${yO}${null===EO?"":`, ${EO} variants`}`
    }
    const pO = "shaderPack:failedWebGpuOff",
      mO = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const OO = !this.noPackSaid;
          return this.noPackSaid = !0, OO
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let jO = null,
      sO = null,
      oO = 0;

    function iO(OO) {
      (0, wO.j)("webgpuloss", OO)
    }

    function lO() {
      return {
        lossHolds: (0, tO.x)(),
        lossStopsPack: (0, tO.H)(),
        anyLoss: (0, tO.i)(),
        oldIntelDriver: !0 === QO.i.getItem(hO.B),
        fewWasmMemories: (0, VO.e)(),
        defaultOffForPacks: LO.e.isWebGpuDefaultOff(),
        defaultOffReason: LO.e.webGpuDefaultOffReason(),
        settingStored: QO.i.getItem(kO.Wb),
        setting: LO.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: BO.currentUrl.getSearchParam(HO.c),
        storedRenderer: QO.i.getItem(HO.e)
      }
    }

    function TO(OO) {
      return function(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === OO || void 0 === OO) return "none";
        if ("object" !== typeof OO) return `unreadable (${typeof OO})`;
        const LO = OO,
          zO = "number" === typeof LO.at ? LO.at : null,
          nO = ["browser " + (yO ? "this one" : "another"), null === zO ? "no time" : `set ${((EO-zO)/bO.h).toFixed(1)} h ago`, `losses ${"number"===typeof LO.losses?LO.losses:"unset (1)"}${null!==zO&&EO-zO<bO.f?", the last within a day":""}`, `first page ${"hidden"===LO.firstPage||"visible"===LO.firstPage?LO.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof LO.holdStep?LO.holdStep:"unset (1)"}${kO?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== LO.reason || void 0 !== LO.message) {
          const OO = "string" === typeof LO.reason ? cO(LO.reason, DO.b) : "no reason";
          nO.push(`cause ${OO} ${!0===LO.causeSent?"reported":"unreported"}`)
        }
        return nO.join(", ")
      }(OO, function(OO) {
        try {
          return "object" === typeof OO && null !== OO && OO.browser === (0, tO.h)()
        } catch {
          return !1
        }
      }(OO), Date.now(), "ios" === (0, dO.getOperatingSystem)())
    }

    function uO() {
      const OO = (0, tO.q)().now;
      return "number" === typeof(null === OO || void 0 === OO ? void 0 : OO.losses) ? OO.losses : null
    }

    function qO() {
      const {
        atLoad: OO,
        now: yO,
        unreported: EO
      } = (0, tO.q)(), kO = JSON.stringify(OO) === JSON.stringify(yO) ? "hh" : `now ${TO(yO)}`;
      iO(`load (wasm, os ${(0,dO.getOperatingSystem)()}): stored loss ${TO(OO)}; ${kO}; cause kept apart ${function(OO,yO){if(null===OO||void 0===OO)return"none";const{reason:EO,at:kO}="object"===typeof OO?OO:{},LO="number"===typeof kO?`
        set $ {
          ((yO - kO) / bO.h).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof EO ? cO(EO, DO.b) : "no reason"
        }, $ {
          LO
        }
        `}((0,gO.h)(),Date.now())}; unreported ${function(OO,yO){if(null===OO||void 0===OO||"object"!==typeof OO)return"none";const EO=OO;return yO.map((OO=>`${OO} ${"number"===typeof EO[OO]?EO[OO]:0}`)).join(", ")}(EO,tO.f)}; webgpu_loss_page ${tO.B}`), iO(`load: ${fO(lO())}; pack expected ${(0,nO.f)(dO.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function xO(OO) {
      jO = OO, iO(function(OO, yO, EO) {
        const kO = OO.setting ? "the setting is on" : (0, UO.d)(OO.packActive, OO.defaultOffForPacks) ? "the pack forces it" : OO.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${FO(OO.useWebGpu)} (${kO}); ${GO(yO)}; webgpu fallback ${null!==EO&&void 0!==EO?EO:"unset"}`
      }(OO, (0, zO.e)(), (0, dO.getWebGpuFallbackReason)()))
    }

    function NO(OO) {
      sO = OO, iO(vO(OO))
    }
    async function IO(OO, yO, kO, LO) {
      const zO = ++oO,
        nO = await async function(OO) {
          var yO, kO, LO, zO, nO;
          const [{
            shaderPackPage: dO,
            harnessShaderPackMode: BO
          }, {
            getShaderPackPolicy: HO
          }, {
            packRunsIn: QO,
            pagePackRunsIn: hO
          }] = await Promise.all([Promise.resolve().then((() => EO(5341))), EO.e(124).then((() => EO(54019))), EO.e(180).then((() => EO(54364)))]), VO = await dO.load();
          if ("none" === VO.status) return null;
          const tO = null !== (yO = BO()) && void 0 !== yO ? yO : HO(OO),
            gO = "active" === VO.status ? hO(VO.pack, tO) : QO(VO.variants, tO);
          return {
            text: `${"active"===VO.status?JO(VO.pack.name,void 0===VO.pack.builtIn?"active":`active (built in: ${VO.pack.builtIn})`,null!==(kO=null===(LO=VO.pack.variants)||void 0===LO?void 0:LO.length)&&void 0!==kO?kO:null):JO(null,`blocked (${VO.messageKey})`,null!==(zO=null===(nO=VO.variants)||void 0===nO?void 0:nO.length)&&void 0!==zO?zO:null)}; game policy ${tO}, runs in it ${gO?"yes":"no"}`,
            runs: gO
          }
        }(OO);
      if (null === nO) return void(mO.noPack() && iO(`join ${zO}: no shader pack on this page (further joins without one not logged)`));
      const dO = mO.join();
      if ("none" === dO) return;
      if ("cap" === dO) return void iO(`join ${zO}: further joins not logged`);
      const BO = function(OO) {
          switch (OO.status) {
            case "ok":
              return void 0 === OO.couldntRun ? "joined" : `joined without the pack: ${OO.couldntRun}`;
            case "xy":
              return "xy";
            case "failed":
              return `failed: ${OO.messageKey}`
          }
        }(yO),
        HO = ("ok" === yO.status ? yO.couldntRun : "failed" === yO.status ? yO.messageKey : void 0) === pO ? `; cause: ${LO()}` : "";
      "outcome" !== dO ? (iO(`join ${zO}: ${nO.text}`), nO.runs && (iO(`join ${zO}: needs WebGPU; ${kO()}`), iO(`join ${zO}: ${fO(lO())}`)), iO(`join ${zO}: ${BO}${HO}`)) : iO(`join ${zO}: ${BO}${HO}`)
    }

    function YO(OO, yO, EO) {
      var kO;
      const LO = null !== (kO = null === yO || void 0 === yO ? void 0 : yO.isRunning()) && void 0 !== kO && kO;
      return IO(OO, EO, (() => `Lite runtime ${null===yO?"no":"yes, running "+(LO?"yes":"no")}; ${GO((0,zO.e)())}`), (() => function(OO, yO, EO, kO) {
        if (null === OO) return "engine choice not seen";
        if (!OO.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (yO.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, UO.d)(OO.packActive, OO.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!yO.lossStopsPack) return (yO.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${ZO(EO,kO)}`
      }(jO, lO(), "ios" === (0, dO.getOperatingSystem)(), uO())))
    }

    function XO(OO, yO, EO) {
      return IO(OO, null !== yO ? {
        status: "failed",
        messageKey: yO
      } : {
        status: "ok",
        couldntRun: null !== EO && void 0 !== EO ? EO : void 0
      }, (() => null === sO ? "pick not seen" : vO(sO)), (() => function(OO, yO, EO, kO) {
        var LO, zO, nO, dO;
        return null === OO ? "pick not seen" : "off_after_loss" === OO.reason ? `off after a loss, ${"pack"===OO.source?ZO(EO,kO):`from ${null!==(dO=OO.source)&&void 0!==dO?dO:"none"}`}` : "not_requested" === OO.reason ? `not requested, from ${null!==(nO=OO.source)&&void 0!==nO?nO:"none"} (setting ${yO.setting?"on":"off"})` : `${null!==(LO=OO.reason)&&void 0!==LO?LO:"none"}, from ${null!==(zO=OO.source)&&void 0!==zO?zO:"none"}`
      }(sO, lO(), "ios" === (0, dO.getOperatingSystem)(), uO())))
    }

    function aO(OO, yO, EO) {
      const kO = mO.loss();
      if ("none" === kO) return;
      if ("cap" === kO) return void iO("further losses not logged");
      const LO = lO();
      iO(function(OO, yO, EO, kO) {
        return `loss (${OO}): ${yO}${null===EO?"":` ${cO(EO,KO)}`}; ${kO}`
      }(OO, yO, EO, `stored ${TO((0,tO.q)().now)}; holds ${LO.lossHolds?"yes":"no"}, stops packs ${LO.lossStopsPack?"yes":"no"}`))
    }
  },
  37890: (OO, yO, EO) => {
    function kO(OO, yO) {
      return OO && !yO
    }
    EO.d(yO, {
      d: () => kO
    })
  },
  40661: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      e: () => LO
    });
    const kO = "renderer",
      LO = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);