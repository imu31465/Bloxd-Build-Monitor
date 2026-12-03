export const id = 88;
export const ids = [88];
export const modules = {
  39539: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      noteJsEngine: () => BI,
      noteJsJoin: () => YI,
      noteWasmJoin: () => UI,
      noteWasmPick: () => tI,
      noteWebGpuLoss: () => GI,
      startWebGpuLossDebug: () => DI
    });
    var WI = sI(406),
      QI = sI(30),
      TI = sI(4493),
      eI = sI(4537),
      gI = sI(777),
      MI = sI(117),
      OI = sI(133),
      lI = sI(4501),
      AI = sI(43),
      cI = sI(145),
      zI = sI(389),
      JI = sI(397),
      qI = sI(762),
      XI = sI(4371),
      wI = sI(421),
      EI = sI(414),
      kI = sI(36501);
    const bI = 40,
      xI = 160;

    function SI(II, RI) {
      return `"${(II.length>RI?`${II.slice(0,RI)}...`:II).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function HI(II) {
      return II ? "yes" : "no"
    }

    function pI(II) {
      var RI;
      const sI = II.storedRenderer;
      return [`loss holds ${HI(II.lossHolds)}`, `stops packs ${HI(II.lossStopsPack)}`, `any loss ${HI(II.anyLoss)}`, `old intel ${HI(II.oldIntelDriver)}`, `few wasm memories ${HI(II.fewWasmMemories)}`, `default off for packs ${HI(II.defaultOffForPacks)}`, `default off reason ${null!==(RI=II.defaultOffReason)&&void 0!==RI?RI:"none"}`, `setting ${II.setting?"on":"off"} (stored ${null===II.settingStored?"unset":II.settingStored?"on":"off"})`, `renderer url ${null===II.urlRenderer?"none":SI(II.urlRenderer,12)}, stored ${null===sI||void 0===sI?"none":SI(String(sI),12)}`].join(", ")
    }

    function vI(II) {
      if (null === II) return "no renderer settled";
      const {
        requested: RI,
        choice: sI,
        source: WI,
        fallbackReason: QI
      } = II;
      return `renderer requested ${RI}, runs ${sI}, from ${WI}${null===QI?"":`, fell back: ${SI(QI,80)}`}`
    }

    function KI(II, RI) {
      return II ? `stopping packs: iOS, ${null!==RI&&void 0!==RI?RI:1} losses in a row within a day` : "stopping packs"
    }

    function rI(II) {
      var RI, sI, WI;
      return `pick (wasm): backend ${null!==(RI=II.backend)&&void 0!==RI?RI:"none"}, webgpu fallback ${null!==(sI=II.reason)&&void 0!==sI?sI:"none"}, from ${null!==(WI=II.source)&&void 0!==WI?WI:"none"}, storage pull breaks ${HI(II.storagePullBreaks)}; packs run ${HI("webgpu"===II.backend)}, else ${II.noWebGpu}`
    }

    function dI(II, RI, sI) {
      return `pack ${null===II?"(name not read)":SI(II,bI)} ${RI}${null===sI?"":`, ${sI} variants`}`
    }
    const jI = "shaderPack:failedWebGpuOff",
      nI = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const II = !this.noPackSaid;
          return this.noPackSaid = !0, II
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let ZI = null,
      LI = null,
      CI = 0;

    function FI(II) {
      (0, XI.o)("webgpuloss", II)
    }

    function iI() {
      return {
        lossHolds: (0, JI.x)(),
        lossStopsPack: (0, JI.B)(),
        anyLoss: (0, JI.i)(),
        oldIntelDriver: !0 === AI.j.getItem(cI.S),
        fewWasmMemories: (0, zI.d)(),
        defaultOffForPacks: QI.b.isWebGpuDefaultOff(),
        defaultOffReason: QI.b.webGpuDefaultOffReason(),
        settingStored: AI.j.getItem(WI.Dc),
        setting: QI.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: OI.currentUrl.getSearchParam(lI.d),
        storedRenderer: AI.j.getItem(lI.g)
      }
    }

    function mI(II) {
      return function(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === II || void 0 === II) return "none";
        if ("object" !== typeof II) return `unreadable (${typeof II})`;
        const QI = II,
          TI = "number" === typeof QI.at ? QI.at : null,
          eI = ["browser " + (RI ? "this one" : "another"), null === TI ? "no time" : `set ${((sI-TI)/wI.g).toFixed(1)} h ago`, `losses ${"number"===typeof QI.losses?QI.losses:"unset (1)"}${null!==TI&&sI-TI<wI.e?", the last within a day":""}`, `first page ${"hidden"===QI.firstPage||"visible"===QI.firstPage?QI.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof QI.holdStep?QI.holdStep:"unset (1)"}${WI?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== QI.reason || void 0 !== QI.message) {
          const II = "string" === typeof QI.reason ? SI(QI.reason, EI.d) : "no reason";
          eI.push(`cause ${II} ${!0===QI.causeSent?"reported":"unreported"}`)
        }
        return eI.join(", ")
      }(II, function(II) {
        try {
          return "object" === typeof II && null !== II && II.browser === (0, JI.g)()
        } catch {
          return !1
        }
      }(II), Date.now(), "ios" === (0, MI.getOperatingSystem)())
    }

    function VI() {
      const II = (0, JI.n)().now;
      return "number" === typeof(null === II || void 0 === II ? void 0 : II.losses) ? II.losses : null
    }

    function DI() {
      const {
        atLoad: II,
        now: RI,
        unreported: sI
      } = (0, JI.n)(), WI = JSON.stringify(II) === JSON.stringify(RI) ? "gA" : `now ${mI(RI)}`;
      FI(`load (${gI.H?"wasm":"js"}, os ${(0,MI.getOperatingSystem)()}): stored loss ${mI(II)}; ${WI}; cause kept apart ${function(II,RI){if(null===II||void 0===II)return"none";const{reason:sI,at:WI}="object"===typeof II?II:{},QI="number"===typeof WI?`
        set $ {
          ((RI - WI) / wI.g).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof sI ? SI(sI, EI.d) : "no reason"
        }, $ {
          QI
        }
        `}((0,qI.l)(),Date.now())}; unreported ${function(II,RI){if(null===II||void 0===II||"object"!==typeof II)return"none";const sI=II;return RI.map((II=>`${II} ${"number"===typeof sI[II]?sI[II]:0}`)).join(", ")}(sI,JI.e)}; webgpu_loss_page ${JI.z}`), FI(`load: ${pI(iI())}; pack expected ${(0,eI.d)(MI.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function BI(II) {
      ZI = II, FI(function(II, RI, sI) {
        const WI = II.setting ? "the setting is on" : (0, kI.e)(II.packActive, II.defaultOffForPacks) ? "the pack forces it" : II.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${HI(II.useWebGpu)} (${WI}); ${vI(RI)}; webgpu fallback ${null!==sI&&void 0!==sI?sI:"unset"}`
      }(II, (0, TI.k)(), (0, MI.getWebGpuFallbackReason)()))
    }

    function tI(II) {
      LI = II, FI(rI(II))
    }
    async function fI(II, RI, WI, QI) {
      const TI = ++CI,
        eI = await async function(II) {
          var RI, WI;
          const [{
            shaderPackPage: QI,
            harnessShaderPackMode: TI
          }, {
            getShaderPackPolicy: eI
          }, {
            packRunsIn: gI
          }] = await Promise.all([Promise.resolve().then((() => sI(4503))), sI.e(118).then((() => sI(54013))), sI.e(161).then((() => sI(55987)))]), MI = await QI.load();
          if ("none" === MI.status) return null;
          const OI = null !== (RI = TI()) && void 0 !== RI ? RI : eI(II),
            lI = "active" === MI.status ? MI.pack.variants : MI.variants,
            AI = gI(lI, OI);
          return {
            text: `${"active"===MI.status?dI(MI.pack.name,"active",lI.length):dI(null,`blocked (${MI.messageKey})`,null!==(WI=null===lI||void 0===lI?void 0:lI.length)&&void 0!==WI?WI:null)}; game policy ${OI}, runs in it ${AI?"yes":"no"}`,
            runs: AI
          }
        }(II);
      if (null === eI) return void(nI.noPack() && FI(`join ${TI}: no shader pack on this page (further joins without one not logged)`));
      const gI = nI.join();
      if ("none" === gI) return;
      if ("cap" === gI) return void FI(`join ${TI}: further joins not logged`);
      const MI = function(II) {
          switch (II.status) {
            case "ok":
              return void 0 === II.couldntRun ? "joined" : `joined without the pack: ${II.couldntRun}`;
            case "AI":
              return "AI";
            case "failed":
              return `failed: ${II.messageKey}`
          }
        }(RI),
        OI = ("ok" === RI.status ? RI.couldntRun : "failed" === RI.status ? RI.messageKey : void 0) === jI ? `; cause: ${QI()}` : "";
      "outcome" !== gI ? (FI(`join ${TI}: ${eI.text}`), eI.runs && (FI(`join ${TI}: needs WebGPU; ${WI()}`), FI(`join ${TI}: ${pI(iI())}`)), FI(`join ${TI}: ${MI}${OI}`)) : FI(`join ${TI}: ${MI}${OI}`)
    }

    function YI(II, RI, sI) {
      var WI;
      const QI = null !== (WI = null === RI || void 0 === RI ? void 0 : RI.isRunning()) && void 0 !== WI && WI;
      return fI(II, sI, (() => `Lite runtime ${null===RI?"no":"yes, running "+(QI?"yes":"no")}; ${vI((0,TI.k)())}`), (() => function(II, RI, sI, WI) {
        if (null === II) return "engine choice not seen";
        if (!II.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (RI.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, kI.e)(II.packActive, II.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!RI.lossStopsPack) return (RI.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${KI(sI,WI)}`
      }(ZI, iI(), "ios" === (0, MI.getOperatingSystem)(), VI())))
    }

    function UI(II, RI, sI) {
      return fI(II, null !== RI ? {
        status: "failed",
        messageKey: RI
      } : {
        status: "ok",
        couldntRun: null !== sI && void 0 !== sI ? sI : void 0
      }, (() => null === LI ? "pick not seen" : rI(LI)), (() => function(II, RI, sI, WI) {
        var QI, TI, eI, gI;
        return null === II ? "pick not seen" : "off_after_loss" === II.reason ? `off after a loss, ${"pack"===II.source?KI(sI,WI):`from ${null!==(gI=II.source)&&void 0!==gI?gI:"none"}`}` : "not_requested" === II.reason ? `not requested, from ${null!==(eI=II.source)&&void 0!==eI?eI:"none"} (setting ${RI.setting?"on":"off"})` : `${null!==(QI=II.reason)&&void 0!==QI?QI:"none"}, from ${null!==(TI=II.source)&&void 0!==TI?TI:"none"}`
      }(LI, iI(), "ios" === (0, MI.getOperatingSystem)(), VI())))
    }

    function GI(II, RI, sI) {
      const WI = nI.loss();
      if ("none" === WI) return;
      if ("cap" === WI) return void FI("further losses not logged");
      const QI = iI();
      FI(function(II, RI, sI, WI) {
        return `loss (${II}): ${RI}${null===sI?"":` ${SI(sI,xI)}`}; ${WI}`
      }(II, RI, sI, `stored ${mI((0,JI.n)().now)}; holds ${QI.lossHolds?"yes":"no"}, stops packs ${QI.lossStopsPack?"yes":"no"}`))
    }
  },
  36501: (II, RI, sI) => {
    function WI(II, RI) {
      return II && !RI
    }
    sI.d(RI, {
      e: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);