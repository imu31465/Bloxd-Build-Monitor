export const id = 96;
export const ids = [96];
export const modules = {
  41739: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      noteJsEngine: () => aD,
      noteJsJoin: () => oD,
      noteWasmJoin: () => gD,
      noteWasmPick: () => RD,
      noteWebGpuLoss: () => vD,
      startWebGpuLossDebug: () => ND
    });
    var kD = FD(414),
      sD = FD(18),
      UD = FD(5544),
      xD = FD(5589),
      dD = FD(105),
      uD = FD(121),
      pD = FD(41405),
      zD = FD(27),
      jD = FD(773),
      tD = FD(977),
      eD = FD(987),
      yD = FD(1015),
      hD = FD(1633),
      rD = FD(424),
      GD = FD(1001),
      BD = FD(38542);
    const LD = 40,
      SD = 160;

    function fD(DD, JD) {
      return `"${(DD.length>JD?`${DD.slice(0,JD)}...`:DD).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function nD(DD) {
      return DD ? "yes" : "no"
    }

    function qD(DD) {
      var JD;
      const FD = DD.storedRenderer;
      return [`loss holds ${nD(DD.lossHolds)}`, `stops packs ${nD(DD.lossStopsPack)}`, `any loss ${nD(DD.anyLoss)}`, `old intel ${nD(DD.oldIntelDriver)}`, `few wasm memories ${nD(DD.fewWasmMemories)}`, `default off for packs ${nD(DD.defaultOffForPacks)}`, `default off reason ${null!==(JD=DD.defaultOffReason)&&void 0!==JD?JD:"none"}`, `setting ${DD.setting?"on":"off"} (stored ${null===DD.settingStored?"unset":DD.settingStored?"on":"off"})`, `renderer url ${null===DD.urlRenderer?"none":fD(DD.urlRenderer,12)}, stored ${null===FD||void 0===FD?"none":fD(String(FD),12)}`].join(", ")
    }

    function ID(DD) {
      if (null === DD) return "no renderer settled";
      const {
        requested: JD,
        choice: FD,
        source: kD,
        fallbackReason: sD
      } = DD;
      return `renderer requested ${JD}, runs ${FD}, from ${kD}${null===sD?"":`, fell back: ${fD(sD,80)}`}`
    }

    function cD(DD, JD) {
      return DD ? `stopping packs: iOS, ${null!==JD&&void 0!==JD?JD:1} losses in a row within a day` : "stopping packs"
    }

    function CD(DD) {
      var JD, FD, kD;
      return `pick (wasm): backend ${null!==(JD=DD.backend)&&void 0!==JD?JD:"none"}, webgpu fallback ${null!==(FD=DD.reason)&&void 0!==FD?FD:"none"}, from ${null!==(kD=DD.source)&&void 0!==kD?kD:"none"}, storage pull breaks ${nD(DD.storagePullBreaks)}; packs run ${nD("webgpu"===DD.backend)}, else ${DD.noWebGpu}`
    }

    function ZD(DD, JD, FD) {
      return `pack ${null===DD?"(name not read)":fD(DD,LD)} ${JD}${null===FD?"":`, ${FD} variants`}`
    }
    const VD = "shaderPack:failedWebGpuOff",
      bD = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const DD = !this.noPackSaid;
          return this.noPackSaid = !0, DD
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let TD = null,
      iD = null,
      mD = 0;

    function KD(DD) {
      (0, hD.h)("webgpuloss", DD)
    }

    function ED() {
      return {
        lossHolds: (0, eD.H)(),
        lossStopsPack: (0, eD.O)(),
        anyLoss: (0, eD.l)(),
        oldIntelDriver: !0 === zD.h.getItem(jD.D),
        fewWasmMemories: (0, tD.b)(),
        defaultOffForPacks: sD.e.isWebGpuDefaultOff(),
        defaultOffReason: sD.e.webGpuDefaultOffReason(),
        settingStored: zD.h.getItem(kD.sc),
        setting: sD.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: uD.currentUrl.getSearchParam(pD.e),
        storedRenderer: zD.h.getItem(pD.f)
      }
    }

    function YD(DD) {
      return function(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === DD || void 0 === DD) return "none";
        if ("object" !== typeof DD) return `unreadable (${typeof DD})`;
        const sD = DD,
          UD = "number" === typeof sD.at ? sD.at : null,
          xD = ["browser " + (JD ? "this one" : "another"), null === UD ? "no time" : `set ${((FD-UD)/rD.p).toFixed(1)} h ago`, `losses ${"number"===typeof sD.losses?sD.losses:"unset (1)"}${null!==UD&&FD-UD<rD.l?", the last within a day":""}`, `first page ${"hidden"===sD.firstPage||"visible"===sD.firstPage?sD.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof sD.holdStep?sD.holdStep:"unset (1)"}${kD?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== sD.reason || void 0 !== sD.message) {
          const DD = "string" === typeof sD.reason ? fD(sD.reason, GD.e) : "no reason";
          xD.push(`cause ${DD} ${!0===sD.causeSent?"reported":"unreported"}`)
        }
        return xD.join(", ")
      }(DD, function(DD) {
        try {
          return "object" === typeof DD && null !== DD && DD.browser === (0, eD.h)()
        } catch {
          return !1
        }
      }(DD), Date.now(), "ios" === (0, dD.getOperatingSystem)())
    }

    function MD() {
      const DD = (0, eD.x)().now;
      return "number" === typeof(null === DD || void 0 === DD ? void 0 : DD.losses) ? DD.losses : null
    }

    function ND() {
      const {
        atLoad: DD,
        now: JD,
        unreported: FD
      } = (0, eD.x)(), kD = JSON.stringify(DD) === JSON.stringify(JD) ? "ej" : `now ${YD(JD)}`;
      KD(`load (wasm, os ${(0,dD.getOperatingSystem)()}): stored loss ${YD(DD)}; ${kD}; cause kept apart ${function(DD,JD){if(null===DD||void 0===DD)return"none";const{reason:FD,at:kD}="object"===typeof DD?DD:{},sD="number"===typeof kD?`
        set $ {
          ((JD - kD) / rD.p).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof FD ? fD(FD, GD.e) : "no reason"
        }, $ {
          sD
        }
        `}((0,yD.h)(),Date.now())}; unreported ${function(DD,JD){if(null===DD||void 0===DD||"object"!==typeof DD)return"none";const FD=DD;return JD.map((DD=>`${DD} ${"number"===typeof FD[DD]?FD[DD]:0}`)).join(", ")}(FD,eD.e)}; webgpu_loss_page ${eD.I}`), KD(`load: ${qD(ED())}; pack expected ${(0,xD.g)(dD.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function aD(DD) {
      TD = DD, KD(function(DD, JD, FD) {
        const kD = DD.setting ? "the setting is on" : (0, BD.c)(DD.packActive, DD.defaultOffForPacks) ? "the pack forces it" : DD.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${nD(DD.useWebGpu)} (${kD}); ${ID(JD)}; webgpu fallback ${null!==FD&&void 0!==FD?FD:"unset"}`
      }(DD, (0, UD.b)(), (0, dD.getWebGpuFallbackReason)()))
    }

    function RD(DD) {
      iD = DD, KD(CD(DD))
    }
    async function HD(DD, JD, kD, sD) {
      const UD = ++mD,
        xD = await async function(DD) {
          var JD, kD, sD, UD, xD;
          const [{
            shaderPackPage: dD,
            harnessShaderPackMode: uD
          }, {
            getShaderPackPolicy: pD
          }, {
            packRunsIn: zD,
            pagePackRunsIn: jD
          }] = await Promise.all([Promise.resolve().then((() => FD(5551))), FD.e(322).then((() => FD(55343))), FD.e(186).then((() => FD(55375)))]), tD = await dD.load();
          if ("none" === tD.status) return null;
          const eD = null !== (JD = uD()) && void 0 !== JD ? JD : pD(DD),
            yD = "active" === tD.status ? jD(tD.pack, eD) : zD(tD.variants, eD);
          return {
            text: `${"active"===tD.status?ZD(tD.pack.name,void 0===tD.pack.builtIn?"active":`active (built in: ${tD.pack.builtIn})`,null!==(kD=null===(sD=tD.pack.variants)||void 0===sD?void 0:sD.length)&&void 0!==kD?kD:null):ZD(null,`blocked (${tD.messageKey})`,null!==(UD=null===(xD=tD.variants)||void 0===xD?void 0:xD.length)&&void 0!==UD?UD:null)}; game policy ${eD}, runs in it ${yD?"yes":"no"}`,
            runs: yD
          }
        }(DD);
      if (null === xD) return void(bD.noPack() && KD(`join ${UD}: no shader pack on this page (further joins without one not logged)`));
      const dD = bD.join();
      if ("none" === dD) return;
      if ("cap" === dD) return void KD(`join ${UD}: further joins not logged`);
      const uD = function(DD) {
          switch (DD.status) {
            case "ok":
              return void 0 === DD.couldntRun ? "joined" : `joined without the pack: ${DD.couldntRun}`;
            case "yD":
              return "yD";
            case "failed":
              return `failed: ${DD.messageKey}`
          }
        }(JD),
        pD = ("ok" === JD.status ? JD.couldntRun : "failed" === JD.status ? JD.messageKey : void 0) === VD ? `; cause: ${sD()}` : "";
      "outcome" !== dD ? (KD(`join ${UD}: ${xD.text}`), xD.runs && (KD(`join ${UD}: needs WebGPU; ${kD()}`), KD(`join ${UD}: ${qD(ED())}`)), KD(`join ${UD}: ${uD}${pD}`)) : KD(`join ${UD}: ${uD}${pD}`)
    }

    function oD(DD, JD, FD) {
      var kD;
      const sD = null !== (kD = null === JD || void 0 === JD ? void 0 : JD.isRunning()) && void 0 !== kD && kD;
      return HD(DD, FD, (() => `Lite runtime ${null===JD?"no":"yes, running "+(sD?"yes":"no")}; ${ID((0,UD.b)())}`), (() => function(DD, JD, FD, kD) {
        if (null === DD) return "engine choice not seen";
        if (!DD.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (JD.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, BD.c)(DD.packActive, DD.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!JD.lossStopsPack) return (JD.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${cD(FD,kD)}`
      }(TD, ED(), "ios" === (0, dD.getOperatingSystem)(), MD())))
    }

    function gD(DD, JD, FD) {
      return HD(DD, null !== JD ? {
        status: "failed",
        messageKey: JD
      } : {
        status: "ok",
        couldntRun: null !== FD && void 0 !== FD ? FD : void 0
      }, (() => null === iD ? "pick not seen" : CD(iD)), (() => function(DD, JD, FD, kD) {
        var sD, UD, xD, dD;
        return null === DD ? "pick not seen" : "off_after_loss" === DD.reason ? `off after a loss, ${"pack"===DD.source?cD(FD,kD):`from ${null!==(dD=DD.source)&&void 0!==dD?dD:"none"}`}` : "not_requested" === DD.reason ? `not requested, from ${null!==(xD=DD.source)&&void 0!==xD?xD:"none"} (setting ${JD.setting?"on":"off"})` : `${null!==(sD=DD.reason)&&void 0!==sD?sD:"none"}, from ${null!==(UD=DD.source)&&void 0!==UD?UD:"none"}`
      }(iD, ED(), "ios" === (0, dD.getOperatingSystem)(), MD())))
    }

    function vD(DD, JD, FD) {
      const kD = bD.loss();
      if ("none" === kD) return;
      if ("cap" === kD) return void KD("further losses not logged");
      const sD = ED();
      KD(function(DD, JD, FD, kD) {
        return `loss (${DD}): ${JD}${null===FD?"":` ${fD(FD,SD)}`}; ${kD}`
      }(DD, JD, FD, `stored ${YD((0,eD.x)().now)}; holds ${sD.lossHolds?"yes":"no"}, stops packs ${sD.lossStopsPack?"yes":"no"}`))
    }
  },
  38542: (DD, JD, FD) => {
    function kD(DD, JD) {
      return DD && !JD
    }
    FD.d(JD, {
      c: () => kD
    })
  },
  41405: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      f: () => sD
    });
    const kD = "renderer",
      sD = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);