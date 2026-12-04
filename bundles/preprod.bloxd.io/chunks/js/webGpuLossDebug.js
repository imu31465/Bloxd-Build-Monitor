export const id = 88;
export const ids = [88];
export const modules = {
  39442: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      noteJsEngine: () => OF,
      noteJsJoin: () => mF,
      noteWasmJoin: () => nF,
      noteWasmPick: () => UF,
      noteWebGpuLoss: () => ZF,
      startWebGpuLossDebug: () => HF
    });
    var KF = IF(440),
      sF = IF(26),
      AF = IF(4414),
      uF = IF(4453),
      iF = IF(1032),
      bF = IF(120),
      oF = IF(128),
      rF = IF(4422),
      GF = IF(49),
      kF = IF(789),
      QF = IF(980),
      YF = IF(988),
      zF = IF(1016),
      BF = IF(4290),
      JF = IF(450),
      SF = IF(1001),
      VF = IF(36347);
    const tF = 40,
      RF = 160;

    function pF(FF, cF) {
      return `"${(FF.length>cF?`${FF.slice(0,cF)}...`:FF).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function fF(FF) {
      return FF ? "yes" : "no"
    }

    function MF(FF) {
      var cF;
      const IF = FF.storedRenderer;
      return [`loss holds ${fF(FF.lossHolds)}`, `stops packs ${fF(FF.lossStopsPack)}`, `any loss ${fF(FF.anyLoss)}`, `old intel ${fF(FF.oldIntelDriver)}`, `few wasm memories ${fF(FF.fewWasmMemories)}`, `default off for packs ${fF(FF.defaultOffForPacks)}`, `default off reason ${null!==(cF=FF.defaultOffReason)&&void 0!==cF?cF:"none"}`, `setting ${FF.setting?"on":"off"} (stored ${null===FF.settingStored?"unset":FF.settingStored?"on":"off"})`, `renderer url ${null===FF.urlRenderer?"none":pF(FF.urlRenderer,12)}, stored ${null===IF||void 0===IF?"none":pF(String(IF),12)}`].join(", ")
    }

    function eF(FF) {
      if (null === FF) return "no renderer settled";
      const {
        requested: cF,
        choice: IF,
        source: KF,
        fallbackReason: sF
      } = FF;
      return `renderer requested ${cF}, runs ${IF}, from ${KF}${null===sF?"":`, fell back: ${pF(sF,80)}`}`
    }

    function DF(FF, cF) {
      return FF ? `stopping packs: iOS, ${null!==cF&&void 0!==cF?cF:1} losses in a row within a day` : "stopping packs"
    }

    function LF(FF) {
      var cF, IF, KF;
      return `pick (wasm): backend ${null!==(cF=FF.backend)&&void 0!==cF?cF:"none"}, webgpu fallback ${null!==(IF=FF.reason)&&void 0!==IF?IF:"none"}, from ${null!==(KF=FF.source)&&void 0!==KF?KF:"none"}, storage pull breaks ${fF(FF.storagePullBreaks)}; packs run ${fF("webgpu"===FF.backend)}, else ${FF.noWebGpu}`
    }

    function CF(FF, cF, IF) {
      return `pack ${null===FF?"(name not read)":pF(FF,tF)} ${cF}${null===IF?"":`, ${IF} variants`}`
    }
    const xF = "shaderPack:failedWebGpuOff",
      aF = new class {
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
    let qF = null,
      PF = null,
      TF = 0;

    function dF(FF) {
      (0, BF.i)("webgpuloss", FF)
    }

    function XF() {
      return {
        lossHolds: (0, YF.H)(),
        lossStopsPack: (0, YF.Q)(),
        anyLoss: (0, YF.j)(),
        oldIntelDriver: !0 === GF.g.getItem(kF.R),
        fewWasmMemories: (0, QF.h)(),
        defaultOffForPacks: sF.c.isWebGpuDefaultOff(),
        defaultOffReason: sF.c.webGpuDefaultOffReason(),
        settingStored: GF.g.getItem(KF.tc),
        setting: sF.c.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: oF.currentUrl.getSearchParam(rF.d),
        storedRenderer: GF.g.getItem(rF.f)
      }
    }

    function yF(FF) {
      return function(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === FF || void 0 === FF) return "none";
        if ("object" !== typeof FF) return `unreadable (${typeof FF})`;
        const sF = FF,
          AF = "number" === typeof sF.at ? sF.at : null,
          uF = ["browser " + (cF ? "this one" : "another"), null === AF ? "no time" : `set ${((IF-AF)/JF.j).toFixed(1)} h ago`, `losses ${"number"===typeof sF.losses?sF.losses:"unset (1)"}${null!==AF&&IF-AF<JF.f?", the last within a day":""}`, `first page ${"hidden"===sF.firstPage||"visible"===sF.firstPage?sF.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof sF.holdStep?sF.holdStep:"unset (1)"}${KF?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== sF.reason || void 0 !== sF.message) {
          const FF = "string" === typeof sF.reason ? pF(sF.reason, SF.c) : "no reason";
          uF.push(`cause ${FF} ${!0===sF.causeSent?"reported":"unreported"}`)
        }
        return uF.join(", ")
      }(FF, function(FF) {
        try {
          return "object" === typeof FF && null !== FF && FF.browser === (0, YF.h)()
        } catch {
          return !1
        }
      }(FF), Date.now(), "ios" === (0, bF.getOperatingSystem)())
    }

    function lF() {
      const FF = (0, YF.s)().now;
      return "number" === typeof(null === FF || void 0 === FF ? void 0 : FF.losses) ? FF.losses : null
    }

    function HF() {
      const {
        atLoad: FF,
        now: cF,
        unreported: IF
      } = (0, YF.s)(), KF = JSON.stringify(FF) === JSON.stringify(cF) ? "SG" : `now ${yF(cF)}`;
      dF(`load (${iF.D?"wasm":"js"}, os ${(0,bF.getOperatingSystem)()}): stored loss ${yF(FF)}; ${KF}; cause kept apart ${function(FF,cF){if(null===FF||void 0===FF)return"none";const{reason:IF,at:KF}="object"===typeof FF?FF:{},sF="number"===typeof KF?`
        set $ {
          ((cF - KF) / JF.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof IF ? pF(IF, SF.c) : "no reason"
        }, $ {
          sF
        }
        `}((0,zF.j)(),Date.now())}; unreported ${function(FF,cF){if(null===FF||void 0===FF||"object"!==typeof FF)return"none";const IF=FF;return cF.map((FF=>`${FF} ${"number"===typeof IF[FF]?IF[FF]:0}`)).join(", ")}(IF,YF.f)}; webgpu_loss_page ${YF.L}`), dF(`load: ${MF(XF())}; pack expected ${(0,uF.g)(bF.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function OF(FF) {
      qF = FF, dF(function(FF, cF, IF) {
        const KF = FF.setting ? "the setting is on" : (0, VF.e)(FF.packActive, FF.defaultOffForPacks) ? "the pack forces it" : FF.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${fF(FF.useWebGpu)} (${KF}); ${eF(cF)}; webgpu fallback ${null!==IF&&void 0!==IF?IF:"unset"}`
      }(FF, (0, AF.g)(), (0, bF.getWebGpuFallbackReason)()))
    }

    function UF(FF) {
      PF = FF, dF(LF(FF))
    }
    async function hF(FF, cF, KF, sF) {
      const AF = ++TF,
        uF = await async function(FF) {
          var cF, KF;
          const [{
            shaderPackPage: sF,
            harnessShaderPackMode: AF
          }, {
            getShaderPackPolicy: uF
          }, {
            packRunsIn: iF
          }] = await Promise.all([Promise.resolve().then((() => IF(4430))), IF.e(118).then((() => IF(53847))), IF.e(161).then((() => IF(55869)))]), bF = await sF.load();
          if ("none" === bF.status) return null;
          const oF = null !== (cF = AF()) && void 0 !== cF ? cF : uF(FF),
            rF = "active" === bF.status ? bF.pack.variants : bF.variants,
            GF = iF(rF, oF);
          return {
            text: `${"active"===bF.status?CF(bF.pack.name,"active",rF.length):CF(null,`blocked (${bF.messageKey})`,null!==(KF=null===rF||void 0===rF?void 0:rF.length)&&void 0!==KF?KF:null)}; game policy ${oF}, runs in it ${GF?"yes":"no"}`,
            runs: GF
          }
        }(FF);
      if (null === uF) return void(aF.noPack() && dF(`join ${AF}: no shader pack on this page (further joins without one not logged)`));
      const iF = aF.join();
      if ("none" === iF) return;
      if ("cap" === iF) return void dF(`join ${AF}: further joins not logged`);
      const bF = function(FF) {
          switch (FF.status) {
            case "ok":
              return void 0 === FF.couldntRun ? "joined" : `joined without the pack: ${FF.couldntRun}`;
            case "NF":
              return "NF";
            case "failed":
              return `failed: ${FF.messageKey}`
          }
        }(cF),
        oF = ("ok" === cF.status ? cF.couldntRun : "failed" === cF.status ? cF.messageKey : void 0) === xF ? `; cause: ${sF()}` : "";
      "outcome" !== iF ? (dF(`join ${AF}: ${uF.text}`), uF.runs && (dF(`join ${AF}: needs WebGPU; ${KF()}`), dF(`join ${AF}: ${MF(XF())}`)), dF(`join ${AF}: ${bF}${oF}`)) : dF(`join ${AF}: ${bF}${oF}`)
    }

    function mF(FF, cF, IF) {
      var KF;
      const sF = null !== (KF = null === cF || void 0 === cF ? void 0 : cF.isRunning()) && void 0 !== KF && KF;
      return hF(FF, IF, (() => `Lite runtime ${null===cF?"no":"yes, running "+(sF?"yes":"no")}; ${eF((0,AF.g)())}`), (() => function(FF, cF, IF, KF) {
        if (null === FF) return "engine choice not seen";
        if (!FF.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (cF.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, VF.e)(FF.packActive, FF.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!cF.lossStopsPack) return (cF.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${DF(IF,KF)}`
      }(qF, XF(), "ios" === (0, bF.getOperatingSystem)(), lF())))
    }

    function nF(FF, cF, IF) {
      return hF(FF, null !== cF ? {
        status: "failed",
        messageKey: cF
      } : {
        status: "ok",
        couldntRun: null !== IF && void 0 !== IF ? IF : void 0
      }, (() => null === PF ? "pick not seen" : LF(PF)), (() => function(FF, cF, IF, KF) {
        var sF, AF, uF, iF;
        return null === FF ? "pick not seen" : "off_after_loss" === FF.reason ? `off after a loss, ${"pack"===FF.source?DF(IF,KF):`from ${null!==(iF=FF.source)&&void 0!==iF?iF:"none"}`}` : "not_requested" === FF.reason ? `not requested, from ${null!==(uF=FF.source)&&void 0!==uF?uF:"none"} (setting ${cF.setting?"on":"off"})` : `${null!==(sF=FF.reason)&&void 0!==sF?sF:"none"}, from ${null!==(AF=FF.source)&&void 0!==AF?AF:"none"}`
      }(PF, XF(), "ios" === (0, bF.getOperatingSystem)(), lF())))
    }

    function ZF(FF, cF, IF) {
      const KF = aF.loss();
      if ("none" === KF) return;
      if ("cap" === KF) return void dF("further losses not logged");
      const sF = XF();
      dF(function(FF, cF, IF, KF) {
        return `loss (${FF}): ${cF}${null===IF?"":` ${pF(IF,RF)}`}; ${KF}`
      }(FF, cF, IF, `stored ${yF((0,YF.s)().now)}; holds ${sF.lossHolds?"yes":"no"}, stops packs ${sF.lossStopsPack?"yes":"no"}`))
    }
  },
  36347: (FF, cF, IF) => {
    function KF(FF, cF) {
      return FF && !cF
    }
    IF.d(cF, {
      e: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);