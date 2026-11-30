export const id = 82;
export const ids = [82];
export const modules = {
  38584: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      noteJsEngine: () => JC,
      noteJsJoin: () => HC,
      noteWasmJoin: () => WC,
      noteWasmPick: () => OC,
      noteWebGpuLoss: () => mC,
      startWebGpuLossDebug: () => FC
    });
    var oC = lC(368),
      aC = lC(22),
      PC = lC(4069),
      AC = lC(4965),
      KC = lC(728),
      LC = lC(125),
      vC = lC(137),
      bC = lC(4075),
      cC = lC(46),
      hC = lC(143),
      kC = lC(346),
      QC = lC(359),
      rC = lC(718),
      yC = lC(4101),
      iC = lC(382),
      XC = lC(378),
      RC = lC(35741);
    const EC = 40,
      xC = 160;

    function nC(CC, DC) {
      return `"${(CC.length>DC?`${CC.slice(0,DC)}...`:CC).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function wC(CC) {
      return CC ? "yes" : "no"
    }

    function uC(CC) {
      var DC;
      const lC = CC.storedRenderer;
      return [`loss holds ${wC(CC.lossHolds)}`, `stops packs ${wC(CC.lossStopsPack)}`, `any loss ${wC(CC.anyLoss)}`, `old intel ${wC(CC.oldIntelDriver)}`, `few wasm memories ${wC(CC.fewWasmMemories)}`, `default off for packs ${wC(CC.defaultOffForPacks)}`, `default off reason ${null!==(DC=CC.defaultOffReason)&&void 0!==DC?DC:"none"}`, `setting ${CC.setting?"on":"off"} (stored ${null===CC.settingStored?"unset":CC.settingStored?"on":"off"})`, `renderer url ${null===CC.urlRenderer?"none":nC(CC.urlRenderer,12)}, stored ${null===lC||void 0===lC?"none":nC(String(lC),12)}`].join(", ")
    }

    function jC(CC) {
      if (null === CC) return "no renderer settled";
      const {
        requested: DC,
        choice: lC,
        source: oC,
        fallbackReason: aC
      } = CC;
      return `renderer requested ${DC}, runs ${lC}, from ${oC}${null===aC?"":`, fell back: ${nC(aC,80)}`}`
    }

    function SC(CC, DC) {
      return CC ? `stopping packs: iOS, ${null!==DC&&void 0!==DC?DC:1} losses in a row within a day` : "stopping packs"
    }

    function BC(CC) {
      var DC, lC, oC;
      return `pick (wasm): backend ${null!==(DC=CC.backend)&&void 0!==DC?DC:"none"}, webgpu fallback ${null!==(lC=CC.reason)&&void 0!==lC?lC:"none"}, from ${null!==(oC=CC.source)&&void 0!==oC?oC:"none"}, storage pull breaks ${wC(CC.storagePullBreaks)}; packs run ${wC("webgpu"===CC.backend)}, else ${CC.noWebGpu}`
    }

    function sC(CC, DC, lC) {
      return `pack ${null===CC?"(name not read)":nC(CC,EC)} ${DC}${null===lC?"":`, ${lC} variants`}`
    }
    const ZC = "shaderPack:failedWebGpuOff",
      UC = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const CC = !this.noPackSaid;
          return this.noPackSaid = !0, CC
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let TC = null,
      dC = null,
      MC = 0;

    function IC(CC) {
      (0, yC.m)("webgpuloss", CC)
    }

    function eC() {
      return {
        lossHolds: (0, QC.G)(),
        lossStopsPack: (0, QC.L)(),
        anyLoss: (0, QC.o)(),
        oldIntelDriver: !0 === cC.i.getItem(hC.K),
        fewWasmMemories: (0, kC.h)(),
        defaultOffForPacks: aC.e.isWebGpuDefaultOff(),
        defaultOffReason: aC.e.webGpuDefaultOffReason(),
        settingStored: cC.i.getItem(oC.nc),
        setting: aC.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: vC.currentUrl.getSearchParam(bC.b),
        storedRenderer: cC.i.getItem(bC.f)
      }
    }

    function qC(CC) {
      return function(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === CC || void 0 === CC) return "none";
        if ("object" !== typeof CC) return `unreadable (${typeof CC})`;
        const aC = CC,
          PC = "number" === typeof aC.at ? aC.at : null,
          AC = ["browser " + (DC ? "this one" : "another"), null === PC ? "no time" : `set ${((lC-PC)/iC.m).toFixed(1)} h ago`, `losses ${"number"===typeof aC.losses?aC.losses:"unset (1)"}${null!==PC&&lC-PC<iC.k?", the last within a day":""}`, `first page ${"hidden"===aC.firstPage||"visible"===aC.firstPage?aC.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof aC.holdStep?aC.holdStep:"unset (1)"}${oC?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== aC.reason || void 0 !== aC.message) {
          const CC = "string" === typeof aC.reason ? nC(aC.reason, XC.b) : "no reason";
          AC.push(`cause ${CC} ${!0===aC.causeSent?"reported":"unreported"}`)
        }
        return AC.join(", ")
      }(CC, function(CC) {
        try {
          return "object" === typeof CC && null !== CC && CC.browser === (0, QC.k)()
        } catch {
          return !1
        }
      }(CC), Date.now(), "ios" === (0, LC.getOperatingSystem)())
    }

    function tC() {
      const CC = (0, QC.x)().now;
      return "number" === typeof(null === CC || void 0 === CC ? void 0 : CC.losses) ? CC.losses : null
    }

    function FC() {
      const {
        atLoad: CC,
        now: DC,
        unreported: lC
      } = (0, QC.x)(), oC = JSON.stringify(CC) === JSON.stringify(DC) ? "pb" : `now ${qC(DC)}`;
      IC(`load (${KC.I?"wasm":"js"}, os ${(0,LC.getOperatingSystem)()}): stored loss ${qC(CC)}; ${oC}; cause kept apart ${function(CC,DC){if(null===CC||void 0===CC)return"none";const{reason:lC,at:oC}="object"===typeof CC?CC:{},aC="number"===typeof oC?`
        set $ {
          ((DC - oC) / iC.m).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof lC ? nC(lC, XC.b) : "no reason"
        }, $ {
          aC
        }
        `}((0,rC.i)(),Date.now())}; unreported ${function(CC,DC){if(null===CC||void 0===CC||"object"!==typeof CC)return"none";const lC=CC;return DC.map((CC=>`${CC} ${"number"===typeof lC[CC]?lC[CC]:0}`)).join(", ")}(lC,QC.h)}; webgpu_loss_page ${QC.J}`), IC(`load: ${uC(eC())}; pack expected ${(0,AC.h)(LC.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function JC(CC) {
      TC = CC, IC(function(CC, DC, lC) {
        const oC = CC.setting ? "the setting is on" : (0, RC.e)(CC.packActive, CC.defaultOffForPacks) ? "the pack forces it" : CC.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${wC(CC.useWebGpu)} (${oC}); ${jC(DC)}; webgpu fallback ${null!==lC&&void 0!==lC?lC:"unset"}`
      }(CC, (0, PC.i)(), (0, LC.getWebGpuFallbackReason)()))
    }

    function OC(CC) {
      dC = CC, IC(BC(CC))
    }
    async function VC(CC, DC, oC, aC) {
      const PC = ++MC,
        AC = await async function(CC) {
          var DC, oC;
          const [{
            shaderPackPage: aC,
            harnessShaderPackMode: PC
          }, {
            getShaderPackPolicy: AC
          }, {
            packRunsIn: KC
          }] = await Promise.all([lC.e(133).then((() => lC(41335))), lC.e(109).then((() => lC(52461))), lC.e(158).then((() => lC(54151)))]), LC = await aC.load();
          if ("none" === LC.status) return null;
          const vC = null !== (DC = PC()) && void 0 !== DC ? DC : AC(CC),
            bC = "active" === LC.status ? LC.pack.variants : LC.variants,
            cC = KC(bC, vC);
          return {
            text: `${"active"===LC.status?sC(LC.pack.name,"active",bC.length):sC(null,`blocked (${LC.messageKey})`,null!==(oC=null===bC||void 0===bC?void 0:bC.length)&&void 0!==oC?oC:null)}; game policy ${vC}, runs in it ${cC?"yes":"no"}`,
            runs: cC
          }
        }(CC);
      if (null === AC) return void(UC.noPack() && IC(`join ${PC}: no shader pack on this page (further joins without one not logged)`));
      const KC = UC.join();
      if ("none" === KC) return;
      if ("cap" === KC) return void IC(`join ${PC}: further joins not logged`);
      const LC = function(CC) {
          switch (CC.status) {
            case "ok":
              return void 0 === CC.couldntRun ? "joined" : `joined without the pack: ${CC.couldntRun}`;
            case "NC":
              return "NC";
            case "failed":
              return `failed: ${CC.messageKey}`
          }
        }(DC),
        vC = ("ok" === DC.status ? DC.couldntRun : "failed" === DC.status ? DC.messageKey : void 0) === ZC ? `; cause: ${aC()}` : "";
      "outcome" !== KC ? (IC(`join ${PC}: ${AC.text}`), AC.runs && (IC(`join ${PC}: needs WebGPU; ${oC()}`), IC(`join ${PC}: ${uC(eC())}`)), IC(`join ${PC}: ${LC}${vC}`)) : IC(`join ${PC}: ${LC}${vC}`)
    }

    function HC(CC, DC, lC) {
      var oC;
      const aC = null !== (oC = null === DC || void 0 === DC ? void 0 : DC.isRunning()) && void 0 !== oC && oC;
      return VC(CC, lC, (() => `Lite runtime ${null===DC?"no":"yes, running "+(aC?"yes":"no")}; ${jC((0,PC.i)())}`), (() => function(CC, DC, lC, oC) {
        if (null === CC) return "engine choice not seen";
        if (!CC.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (DC.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, RC.e)(CC.packActive, CC.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!DC.lossStopsPack) return (DC.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${SC(lC,oC)}`
      }(TC, eC(), "ios" === (0, LC.getOperatingSystem)(), tC())))
    }

    function WC(CC, DC, lC) {
      return VC(CC, null !== DC ? {
        status: "failed",
        messageKey: DC
      } : {
        status: "ok",
        couldntRun: null !== lC && void 0 !== lC ? lC : void 0
      }, (() => null === dC ? "pick not seen" : BC(dC)), (() => function(CC, DC, lC, oC) {
        var aC, PC, AC, KC;
        return null === CC ? "pick not seen" : "off_after_loss" === CC.reason ? `off after a loss, ${"pack"===CC.source?SC(lC,oC):`from ${null!==(KC=CC.source)&&void 0!==KC?KC:"none"}`}` : "not_requested" === CC.reason ? `not requested, from ${null!==(AC=CC.source)&&void 0!==AC?AC:"none"} (setting ${DC.setting?"on":"off"})` : `${null!==(aC=CC.reason)&&void 0!==aC?aC:"none"}, from ${null!==(PC=CC.source)&&void 0!==PC?PC:"none"}`
      }(dC, eC(), "ios" === (0, LC.getOperatingSystem)(), tC())))
    }

    function mC(CC, DC, lC) {
      const oC = UC.loss();
      if ("none" === oC) return;
      if ("cap" === oC) return void IC("further losses not logged");
      const aC = eC();
      IC(function(CC, DC, lC, oC) {
        return `loss (${CC}): ${DC}${null===lC?"":` ${nC(lC,xC)}`}; ${oC}`
      }(CC, DC, lC, `stored ${qC((0,QC.x)().now)}; holds ${aC.lossHolds?"yes":"no"}, stops packs ${aC.lossStopsPack?"yes":"no"}`))
    }
  },
  35741: (CC, DC, lC) => {
    function oC(CC, DC) {
      return CC && !DC
    }
    lC.d(DC, {
      e: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);