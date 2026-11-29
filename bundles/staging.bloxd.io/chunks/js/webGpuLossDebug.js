export const id = 81;
export const ids = [81];
export const modules = {
  37937: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      noteJsEngine: () => qX,
      noteJsJoin: () => DX,
      noteWasmJoin: () => IX,
      noteWasmPick: () => lX,
      noteWebGpuLoss: () => wX,
      startWebGpuLossDebug: () => KX
    });
    var fX = CX(381),
      aX = CX(23),
      nX = CX(3913),
      AX = CX(4694),
      oX = CX(710),
      iX = CX(104),
      LX = CX(115),
      cX = CX(3918),
      dX = CX(34),
      hX = CX(127),
      PX = CX(355),
      GX = CX(369),
      NX = CX(704),
      eX = CX(3947),
      bX = CX(395),
      QX = CX(393),
      TX = CX(35411);
    const uX = 40,
      jX = 160;

    function SX(XX, RX) {
      return `"${(XX.length>RX?`${XX.slice(0,RX)}...`:XX).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function zX(XX) {
      return XX ? "yes" : "no"
    }

    function WX(XX) {
      var RX;
      const CX = XX.storedRenderer;
      return [`loss holds ${zX(XX.lossHolds)}`, `stops packs ${zX(XX.lossStopsPack)}`, `any loss ${zX(XX.anyLoss)}`, `old intel ${zX(XX.oldIntelDriver)}`, `few wasm memories ${zX(XX.fewWasmMemories)}`, `default off for packs ${zX(XX.defaultOffForPacks)}`, `default off reason ${null!==(RX=XX.defaultOffReason)&&void 0!==RX?RX:"none"}`, `setting ${XX.setting?"on":"off"} (stored ${null===XX.settingStored?"unset":XX.settingStored?"on":"off"})`, `renderer url ${null===XX.urlRenderer?"none":SX(XX.urlRenderer,12)}, stored ${null===CX||void 0===CX?"none":SX(String(CX),12)}`].join(", ")
    }

    function ZX(XX) {
      if (null === XX) return "no renderer settled";
      const {
        requested: RX,
        choice: CX,
        source: fX,
        fallbackReason: aX
      } = XX;
      return `renderer requested ${RX}, runs ${CX}, from ${fX}${null===aX?"":`, fell back: ${SX(aX,80)}`}`
    }

    function JX(XX, RX) {
      return XX ? `stopping packs: iOS, ${null!==RX&&void 0!==RX?RX:1} losses in a row within a day` : "stopping packs"
    }

    function pX(XX) {
      var RX, CX, fX;
      return `pick (wasm): backend ${null!==(RX=XX.backend)&&void 0!==RX?RX:"none"}, webgpu fallback ${null!==(CX=XX.reason)&&void 0!==CX?CX:"none"}, from ${null!==(fX=XX.source)&&void 0!==fX?fX:"none"}, storage pull breaks ${zX(XX.storagePullBreaks)}; packs run ${zX("webgpu"===XX.backend)}, else ${XX.noWebGpu}`
    }

    function BX(XX, RX, CX) {
      return `pack ${null===XX?"(name not read)":SX(XX,uX)} ${RX}${null===CX?"":`, ${CX} variants`}`
    }
    const VX = "shaderPack:failedWebGpuOff",
      MX = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const XX = !this.noPackSaid;
          return this.noPackSaid = !0, XX
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let UX = null,
      FX = null,
      xX = 0;

    function yX(XX) {
      (0, eX.n)("webgpuloss", XX)
    }

    function kX() {
      return {
        lossHolds: (0, GX.u)(),
        lossStopsPack: (0, GX.F)(),
        anyLoss: (0, GX.h)(),
        oldIntelDriver: !0 === dX.k.getItem(hX.H),
        fewWasmMemories: (0, PX.f)(),
        defaultOffForPacks: aX.d.isWebGpuDefaultOff(),
        defaultOffReason: aX.d.webGpuDefaultOffReason(),
        settingStored: dX.k.getItem(fX.tc),
        setting: aX.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: LX.currentUrl.getSearchParam(cX.e),
        storedRenderer: dX.k.getItem(cX.i)
      }
    }

    function mX(XX) {
      return function(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === XX || void 0 === XX) return "none";
        if ("object" !== typeof XX) return `unreadable (${typeof XX})`;
        const aX = XX,
          nX = "number" === typeof aX.at ? aX.at : null,
          AX = ["browser " + (RX ? "this one" : "another"), null === nX ? "no time" : `set ${((CX-nX)/bX.n).toFixed(1)} h ago`, `losses ${"number"===typeof aX.losses?aX.losses:"unset (1)"}${null!==nX&&CX-nX<bX.k?", the last within a day":""}`, `first page ${"hidden"===aX.firstPage||"visible"===aX.firstPage?aX.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof aX.holdStep?aX.holdStep:"unset (1)"}${fX?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== aX.reason || void 0 !== aX.message) {
          const XX = "string" === typeof aX.reason ? SX(aX.reason, QX.c) : "no reason";
          AX.push(`cause ${XX} ${!0===aX.causeSent?"reported":"unreported"}`)
        }
        return AX.join(", ")
      }(XX, function(XX) {
        try {
          return "object" === typeof XX && null !== XX && XX.browser === (0, GX.e)()
        } catch {
          return !1
        }
      }(XX), Date.now(), "ios" === (0, iX.getOperatingSystem)())
    }

    function vX() {
      const XX = (0, GX.n)().now;
      return "number" === typeof(null === XX || void 0 === XX ? void 0 : XX.losses) ? XX.losses : null
    }

    function KX() {
      const {
        atLoad: XX,
        now: RX,
        unreported: CX
      } = (0, GX.n)(), fX = JSON.stringify(XX) === JSON.stringify(RX) ? "Td" : `now ${mX(RX)}`;
      yX(`load (${oX.I?"wasm":"js"}, os ${(0,iX.getOperatingSystem)()}): stored loss ${mX(XX)}; ${fX}; cause kept apart ${function(XX,RX){if(null===XX||void 0===XX)return"none";const{reason:CX,at:fX}="object"===typeof XX?XX:{},aX="number"===typeof fX?`
        set $ {
          ((RX - fX) / bX.n).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof CX ? SX(CX, QX.c) : "no reason"
        }, $ {
          aX
        }
        `}((0,NX.f)(),Date.now())}; unreported ${function(XX,RX){if(null===XX||void 0===XX||"object"!==typeof XX)return"none";const CX=XX;return RX.map((XX=>`${XX} ${"number"===typeof CX[XX]?CX[XX]:0}`)).join(", ")}(CX,GX.d)}; webgpu_loss_page ${GX.y}`), yX(`load: ${WX(kX())}; pack expected ${(0,AX.h)(iX.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function qX(XX) {
      UX = XX, yX(function(XX, RX, CX) {
        const fX = XX.setting ? "the setting is on" : (0, TX.c)(XX.packActive, XX.defaultOffForPacks) ? "the pack forces it" : XX.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${zX(XX.useWebGpu)} (${fX}); ${ZX(RX)}; webgpu fallback ${null!==CX&&void 0!==CX?CX:"unset"}`
      }(XX, (0, nX.f)(), (0, iX.getWebGpuFallbackReason)()))
    }

    function lX(XX) {
      FX = XX, yX(pX(XX))
    }
    async function YX(XX, RX, fX, aX) {
      const nX = ++xX,
        AX = await async function(XX) {
          var RX, fX;
          const [{
            shaderPackPage: aX,
            harnessShaderPackMode: nX
          }, {
            getShaderPackPolicy: AX
          }, {
            packRunsIn: oX
          }] = await Promise.all([CX.e(138).then((() => CX(40862))), CX.e(108).then((() => CX(45474))), CX.e(162).then((() => CX(45478)))]), iX = await aX.load();
          if ("none" === iX.status) return null;
          const LX = null !== (RX = nX()) && void 0 !== RX ? RX : AX(XX),
            cX = "active" === iX.status ? iX.pack.variants : iX.variants,
            dX = oX(cX, LX);
          return {
            text: `${"active"===iX.status?BX(iX.pack.name,"active",cX.length):BX(null,`blocked (${iX.messageKey})`,null!==(fX=null===cX||void 0===cX?void 0:cX.length)&&void 0!==fX?fX:null)}; game policy ${LX}, runs in it ${dX?"yes":"no"}`,
            runs: dX
          }
        }(XX);
      if (null === AX) return void(MX.noPack() && yX(`join ${nX}: no shader pack on this page (further joins without one not logged)`));
      const oX = MX.join();
      if ("none" === oX) return;
      if ("cap" === oX) return void yX(`join ${nX}: further joins not logged`);
      const iX = function(XX) {
          switch (XX.status) {
            case "ok":
              return void 0 === XX.couldntRun ? "joined" : `joined without the pack: ${XX.couldntRun}`;
            case "MX":
              return "MX";
            case "failed":
              return `failed: ${XX.messageKey}`
          }
        }(RX),
        LX = ("ok" === RX.status ? RX.couldntRun : "failed" === RX.status ? RX.messageKey : void 0) === VX ? `; cause: ${aX()}` : "";
      "outcome" !== oX ? (yX(`join ${nX}: ${AX.text}`), AX.runs && (yX(`join ${nX}: needs WebGPU; ${fX()}`), yX(`join ${nX}: ${WX(kX())}`)), yX(`join ${nX}: ${iX}${LX}`)) : yX(`join ${nX}: ${iX}${LX}`)
    }

    function DX(XX, RX, CX) {
      var fX;
      const aX = null !== (fX = null === RX || void 0 === RX ? void 0 : RX.isRunning()) && void 0 !== fX && fX;
      return YX(XX, CX, (() => `Lite runtime ${null===RX?"no":"yes, running "+(aX?"yes":"no")}; ${ZX((0,nX.f)())}`), (() => function(XX, RX, CX, fX) {
        if (null === XX) return "engine choice not seen";
        if (!XX.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (RX.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, TX.c)(XX.packActive, XX.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!RX.lossStopsPack) return (RX.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${JX(CX,fX)}`
      }(UX, kX(), "ios" === (0, iX.getOperatingSystem)(), vX())))
    }

    function IX(XX, RX, CX) {
      return YX(XX, null !== RX ? {
        status: "failed",
        messageKey: RX
      } : {
        status: "ok",
        couldntRun: null !== CX && void 0 !== CX ? CX : void 0
      }, (() => null === FX ? "pick not seen" : pX(FX)), (() => function(XX, RX, CX, fX) {
        var aX, nX, AX, oX;
        return null === XX ? "pick not seen" : "off_after_loss" === XX.reason ? `off after a loss, ${"pack"===XX.source?JX(CX,fX):`from ${null!==(oX=XX.source)&&void 0!==oX?oX:"none"}`}` : "not_requested" === XX.reason ? `not requested, from ${null!==(AX=XX.source)&&void 0!==AX?AX:"none"} (setting ${RX.setting?"on":"off"})` : `${null!==(aX=XX.reason)&&void 0!==aX?aX:"none"}, from ${null!==(nX=XX.source)&&void 0!==nX?nX:"none"}`
      }(FX, kX(), "ios" === (0, iX.getOperatingSystem)(), vX())))
    }

    function wX(XX, RX, CX) {
      const fX = MX.loss();
      if ("none" === fX) return;
      if ("cap" === fX) return void yX("further losses not logged");
      const aX = kX();
      yX(function(XX, RX, CX, fX) {
        return `loss (${XX}): ${RX}${null===CX?"":` ${SX(CX,jX)}`}; ${fX}`
      }(XX, RX, CX, `stored ${mX((0,GX.n)().now)}; holds ${aX.lossHolds?"yes":"no"}, stops packs ${aX.lossStopsPack?"yes":"no"}`))
    }
  },
  35411: (XX, RX, CX) => {
    function fX(XX, RX) {
      return XX && !RX
    }
    CX.d(RX, {
      c: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);