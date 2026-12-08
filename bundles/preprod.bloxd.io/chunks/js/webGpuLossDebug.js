export const id = 90;
export const ids = [90];
export const modules = {
  40115: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      noteJsEngine: () => eP,
      noteJsJoin: () => BP,
      noteWasmJoin: () => QP,
      noteWasmPick: () => dP,
      noteWebGpuLoss: () => CP,
      startWebGpuLossDebug: () => qP
    });
    var AP = RP(445),
      fP = RP(16),
      sP = RP(4977),
      SP = RP(5014),
      GP = RP(1054),
      lP = RP(115),
      wP = RP(127),
      IP = RP(4983),
      gP = RP(36),
      jP = RP(814),
      vP = RP(1020),
      yP = RP(1029),
      zP = RP(1045),
      pP = RP(4492),
      xP = RP(457),
      LP = RP(1035),
      HP = RP(37001);
    const ZP = 40,
      nP = 160;

    function DP(PP, JP) {
      return `"${(PP.length>JP?`${PP.slice(0,JP)}...`:PP).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function TP(PP) {
      return PP ? "yes" : "no"
    }

    function hP(PP) {
      var JP;
      const RP = PP.storedRenderer;
      return [`loss holds ${TP(PP.lossHolds)}`, `stops packs ${TP(PP.lossStopsPack)}`, `any loss ${TP(PP.anyLoss)}`, `old intel ${TP(PP.oldIntelDriver)}`, `few wasm memories ${TP(PP.fewWasmMemories)}`, `default off for packs ${TP(PP.defaultOffForPacks)}`, `default off reason ${null!==(JP=PP.defaultOffReason)&&void 0!==JP?JP:"none"}`, `setting ${PP.setting?"on":"off"} (stored ${null===PP.settingStored?"unset":PP.settingStored?"on":"off"})`, `renderer url ${null===PP.urlRenderer?"none":DP(PP.urlRenderer,12)}, stored ${null===RP||void 0===RP?"none":DP(String(RP),12)}`].join(", ")
    }

    function aP(PP) {
      if (null === PP) return "no renderer settled";
      const {
        requested: JP,
        choice: RP,
        source: AP,
        fallbackReason: fP
      } = PP;
      return `renderer requested ${JP}, runs ${RP}, from ${AP}${null===fP?"":`, fell back: ${DP(fP,80)}`}`
    }

    function YP(PP, JP) {
      return PP ? `stopping packs: iOS, ${null!==JP&&void 0!==JP?JP:1} losses in a row within a day` : "stopping packs"
    }

    function iP(PP) {
      var JP, RP, AP;
      return `pick (wasm): backend ${null!==(JP=PP.backend)&&void 0!==JP?JP:"none"}, webgpu fallback ${null!==(RP=PP.reason)&&void 0!==RP?RP:"none"}, from ${null!==(AP=PP.source)&&void 0!==AP?AP:"none"}, storage pull breaks ${TP(PP.storagePullBreaks)}; packs run ${TP("webgpu"===PP.backend)}, else ${PP.noWebGpu}`
    }

    function WP(PP, JP, RP) {
      return `pack ${null===PP?"(name not read)":DP(PP,ZP)} ${JP}${null===RP?"":`, ${RP} variants`}`
    }
    const mP = "shaderPack:failedWebGpuOff",
      OP = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const PP = !this.noPackSaid;
          return this.noPackSaid = !0, PP
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let rP = null,
      XP = null,
      oP = 0;

    function NP(PP) {
      (0, pP.e)("webgpuloss", PP)
    }

    function cP() {
      return {
        lossHolds: (0, yP.z)(),
        lossStopsPack: (0, yP.E)(),
        anyLoss: (0, yP.m)(),
        oldIntelDriver: !0 === gP.h.getItem(jP.ab),
        fewWasmMemories: (0, vP.e)(),
        defaultOffForPacks: fP.e.isWebGpuDefaultOff(),
        defaultOffReason: fP.e.webGpuDefaultOffReason(),
        settingStored: gP.h.getItem(AP.sc),
        setting: fP.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: wP.currentUrl.getSearchParam(IP.d),
        storedRenderer: gP.h.getItem(IP.h)
      }
    }

    function FP(PP) {
      return function(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === PP || void 0 === PP) return "none";
        if ("object" !== typeof PP) return `unreadable (${typeof PP})`;
        const fP = PP,
          sP = "number" === typeof fP.at ? fP.at : null,
          SP = ["browser " + (JP ? "this one" : "another"), null === sP ? "no time" : `set ${((RP-sP)/xP.k).toFixed(1)} h ago`, `losses ${"number"===typeof fP.losses?fP.losses:"unset (1)"}${null!==sP&&RP-sP<xP.g?", the last within a day":""}`, `first page ${"hidden"===fP.firstPage||"visible"===fP.firstPage?fP.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof fP.holdStep?fP.holdStep:"unset (1)"}${AP?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== fP.reason || void 0 !== fP.message) {
          const PP = "string" === typeof fP.reason ? DP(fP.reason, LP.c) : "no reason";
          SP.push(`cause ${PP} ${!0===fP.causeSent?"reported":"unreported"}`)
        }
        return SP.join(", ")
      }(PP, function(PP) {
        try {
          return "object" === typeof PP && null !== PP && PP.browser === (0, yP.i)()
        } catch {
          return !1
        }
      }(PP), Date.now(), "ios" === (0, lP.getOperatingSystem)())
    }

    function kP() {
      const PP = (0, yP.t)().now;
      return "number" === typeof(null === PP || void 0 === PP ? void 0 : PP.losses) ? PP.losses : null
    }

    function qP() {
      const {
        atLoad: PP,
        now: JP,
        unreported: RP
      } = (0, yP.t)(), AP = JSON.stringify(PP) === JSON.stringify(JP) ? "jg" : `now ${FP(JP)}`;
      NP(`load (${GP.B?"wasm":"js"}, os ${(0,lP.getOperatingSystem)()}): stored loss ${FP(PP)}; ${AP}; cause kept apart ${function(PP,JP){if(null===PP||void 0===PP)return"none";const{reason:RP,at:AP}="object"===typeof PP?PP:{},fP="number"===typeof AP?`
        set $ {
          ((JP - AP) / xP.k).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof RP ? DP(RP, LP.c) : "no reason"
        }, $ {
          fP
        }
        `}((0,zP.i)(),Date.now())}; unreported ${function(PP,JP){if(null===PP||void 0===PP||"object"!==typeof PP)return"none";const RP=PP;return JP.map((PP=>`${PP} ${"number"===typeof RP[PP]?RP[PP]:0}`)).join(", ")}(RP,yP.e)}; webgpu_loss_page ${yP.B}`), NP(`load: ${hP(cP())}; pack expected ${(0,SP.c)(lP.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function eP(PP) {
      rP = PP, NP(function(PP, JP, RP) {
        const AP = PP.setting ? "the setting is on" : (0, HP.d)(PP.packActive, PP.defaultOffForPacks) ? "the pack forces it" : PP.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${TP(PP.useWebGpu)} (${AP}); ${aP(JP)}; webgpu fallback ${null!==RP&&void 0!==RP?RP:"unset"}`
      }(PP, (0, sP.l)(), (0, lP.getWebGpuFallbackReason)()))
    }

    function dP(PP) {
      XP = PP, NP(iP(PP))
    }
    async function KP(PP, JP, AP, fP) {
      const sP = ++oP,
        SP = await async function(PP) {
          var JP, AP;
          const [{
            shaderPackPage: fP,
            harnessShaderPackMode: sP
          }, {
            getShaderPackPolicy: SP
          }, {
            packRunsIn: GP
          }] = await Promise.all([Promise.resolve().then((() => RP(4989))), RP.e(122).then((() => RP(55246))), RP.e(167).then((() => RP(57159)))]), lP = await fP.load();
          if ("none" === lP.status) return null;
          const wP = null !== (JP = sP()) && void 0 !== JP ? JP : SP(PP),
            IP = "active" === lP.status ? lP.pack.variants : lP.variants,
            gP = GP(IP, wP);
          return {
            text: `${"active"===lP.status?WP(lP.pack.name,"active",IP.length):WP(null,`blocked (${lP.messageKey})`,null!==(AP=null===IP||void 0===IP?void 0:IP.length)&&void 0!==AP?AP:null)}; game policy ${wP}, runs in it ${gP?"yes":"no"}`,
            runs: gP
          }
        }(PP);
      if (null === SP) return void(OP.noPack() && NP(`join ${sP}: no shader pack on this page (further joins without one not logged)`));
      const GP = OP.join();
      if ("none" === GP) return;
      if ("cap" === GP) return void NP(`join ${sP}: further joins not logged`);
      const lP = function(PP) {
          switch (PP.status) {
            case "ok":
              return void 0 === PP.couldntRun ? "joined" : `joined without the pack: ${PP.couldntRun}`;
            case "NR":
              return "NR";
            case "failed":
              return `failed: ${PP.messageKey}`
          }
        }(JP),
        wP = ("ok" === JP.status ? JP.couldntRun : "failed" === JP.status ? JP.messageKey : void 0) === mP ? `; cause: ${fP()}` : "";
      "outcome" !== GP ? (NP(`join ${sP}: ${SP.text}`), SP.runs && (NP(`join ${sP}: needs WebGPU; ${AP()}`), NP(`join ${sP}: ${hP(cP())}`)), NP(`join ${sP}: ${lP}${wP}`)) : NP(`join ${sP}: ${lP}${wP}`)
    }

    function BP(PP, JP, RP) {
      var AP;
      const fP = null !== (AP = null === JP || void 0 === JP ? void 0 : JP.isRunning()) && void 0 !== AP && AP;
      return KP(PP, RP, (() => `Lite runtime ${null===JP?"no":"yes, running "+(fP?"yes":"no")}; ${aP((0,sP.l)())}`), (() => function(PP, JP, RP, AP) {
        if (null === PP) return "engine choice not seen";
        if (!PP.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (JP.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, HP.d)(PP.packActive, PP.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!JP.lossStopsPack) return (JP.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${YP(RP,AP)}`
      }(rP, cP(), "ios" === (0, lP.getOperatingSystem)(), kP())))
    }

    function QP(PP, JP, RP) {
      return KP(PP, null !== JP ? {
        status: "failed",
        messageKey: JP
      } : {
        status: "ok",
        couldntRun: null !== RP && void 0 !== RP ? RP : void 0
      }, (() => null === XP ? "pick not seen" : iP(XP)), (() => function(PP, JP, RP, AP) {
        var fP, sP, SP, GP;
        return null === PP ? "pick not seen" : "off_after_loss" === PP.reason ? `off after a loss, ${"pack"===PP.source?YP(RP,AP):`from ${null!==(GP=PP.source)&&void 0!==GP?GP:"none"}`}` : "not_requested" === PP.reason ? `not requested, from ${null!==(SP=PP.source)&&void 0!==SP?SP:"none"} (setting ${JP.setting?"on":"off"})` : `${null!==(fP=PP.reason)&&void 0!==fP?fP:"none"}, from ${null!==(sP=PP.source)&&void 0!==sP?sP:"none"}`
      }(XP, cP(), "ios" === (0, lP.getOperatingSystem)(), kP())))
    }

    function CP(PP, JP, RP) {
      const AP = OP.loss();
      if ("none" === AP) return;
      if ("cap" === AP) return void NP("further losses not logged");
      const fP = cP();
      NP(function(PP, JP, RP, AP) {
        return `loss (${PP}): ${JP}${null===RP?"":` ${DP(RP,nP)}`}; ${AP}`
      }(PP, JP, RP, `stored ${FP((0,yP.t)().now)}; holds ${fP.lossHolds?"yes":"no"}, stops packs ${fP.lossStopsPack?"yes":"no"}`))
    }
  },
  37001: (PP, JP, RP) => {
    function AP(PP, JP) {
      return PP && !JP
    }
    RP.d(JP, {
      d: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);