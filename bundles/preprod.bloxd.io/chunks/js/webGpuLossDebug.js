export const id = 85;
export const ids = [85];
export const modules = {
  39306: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      noteJsEngine: () => oV,
      noteJsJoin: () => GV,
      noteWasmJoin: () => JV,
      noteWasmPick: () => hV,
      noteWebGpuLoss: () => NV,
      startWebGpuLossDebug: () => QV
    });
    var tV = PV(396),
      pV = PV(24),
      fV = PV(4386),
      IV = PV(4417),
      SV = PV(701),
      gV = PV(112),
      jV = PV(121),
      ZV = PV(4389),
      cV = PV(42),
      bV = PV(127),
      kV = PV(371),
      LV = PV(385),
      TV = PV(687),
      wV = PV(4265),
      nV = PV(411),
      eV = PV(405),
      sV = PV(36347);
    const YV = 40,
      UV = 160;

    function CV(VV, XV) {
      return `"${(VV.length>XV?`${VV.slice(0,XV)}...`:VV).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function lV(VV) {
      return VV ? "yes" : "no"
    }

    function EV(VV) {
      var XV;
      const PV = VV.storedRenderer;
      return [`loss holds ${lV(VV.lossHolds)}`, `stops packs ${lV(VV.lossStopsPack)}`, `any loss ${lV(VV.anyLoss)}`, `old intel ${lV(VV.oldIntelDriver)}`, `few wasm memories ${lV(VV.fewWasmMemories)}`, `default off for packs ${lV(VV.defaultOffForPacks)}`, `default off reason ${null!==(XV=VV.defaultOffReason)&&void 0!==XV?XV:"none"}`, `setting ${VV.setting?"on":"off"} (stored ${null===VV.settingStored?"unset":VV.settingStored?"on":"off"})`, `renderer url ${null===VV.urlRenderer?"none":CV(VV.urlRenderer,12)}, stored ${null===PV||void 0===PV?"none":CV(String(PV),12)}`].join(", ")
    }

    function OV(VV) {
      if (null === VV) return "no renderer settled";
      const {
        requested: XV,
        choice: PV,
        source: tV,
        fallbackReason: pV
      } = VV;
      return `renderer requested ${XV}, runs ${PV}, from ${tV}${null===pV?"":`, fell back: ${CV(pV,80)}`}`
    }

    function FV(VV, XV) {
      return VV ? `stopping packs: iOS, ${null!==XV&&void 0!==XV?XV:1} losses in a row within a day` : "stopping packs"
    }

    function KV(VV) {
      var XV, PV, tV;
      return `pick (wasm): backend ${null!==(XV=VV.backend)&&void 0!==XV?XV:"none"}, webgpu fallback ${null!==(PV=VV.reason)&&void 0!==PV?PV:"none"}, from ${null!==(tV=VV.source)&&void 0!==tV?tV:"none"}, storage pull breaks ${lV(VV.storagePullBreaks)}; packs run ${lV("webgpu"===VV.backend)}, else ${VV.noWebGpu}`
    }

    function rV(VV, XV, PV) {
      return `pack ${null===VV?"(name not read)":CV(VV,YV)} ${XV}${null===PV?"":`, ${PV} variants`}`
    }
    const WV = "shaderPack:failedWebGpuOff",
      dV = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const VV = !this.noPackSaid;
          return this.noPackSaid = !0, VV
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let aV = null,
      iV = null,
      zV = 0;

    function uV(VV) {
      (0, wV.i)("webgpuloss", VV)
    }

    function vV() {
      return {
        lossHolds: (0, LV.y)(),
        lossStopsPack: (0, LV.G)(),
        anyLoss: (0, LV.k)(),
        oldIntelDriver: !0 === cV.l.getItem(bV.N),
        fewWasmMemories: (0, kV.f)(),
        defaultOffForPacks: pV.b.isWebGpuDefaultOff(),
        defaultOffReason: pV.b.webGpuDefaultOffReason(),
        settingStored: cV.l.getItem(tV.ic),
        setting: pV.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: jV.currentUrl.getSearchParam(ZV.d),
        storedRenderer: cV.l.getItem(ZV.e)
      }
    }

    function DV(VV) {
      return function(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === VV || void 0 === VV) return "none";
        if ("object" !== typeof VV) return `unreadable (${typeof VV})`;
        const pV = VV,
          fV = "number" === typeof pV.at ? pV.at : null,
          IV = ["browser " + (XV ? "this one" : "another"), null === fV ? "no time" : `set ${((PV-fV)/nV.m).toFixed(1)} h ago`, `losses ${"number"===typeof pV.losses?pV.losses:"unset (1)"}${null!==fV&&PV-fV<nV.j?", the last within a day":""}`, `first page ${"hidden"===pV.firstPage||"visible"===pV.firstPage?pV.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof pV.holdStep?pV.holdStep:"unset (1)"}${tV?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== pV.reason || void 0 !== pV.message) {
          const VV = "string" === typeof pV.reason ? CV(pV.reason, eV.c) : "no reason";
          IV.push(`cause ${VV} ${!0===pV.causeSent?"reported":"unreported"}`)
        }
        return IV.join(", ")
      }(VV, function(VV) {
        try {
          return "object" === typeof VV && null !== VV && VV.browser === (0, LV.i)()
        } catch {
          return !1
        }
      }(VV), Date.now(), "ios" === (0, gV.getOperatingSystem)())
    }

    function BV() {
      const VV = (0, LV.q)().now;
      return "number" === typeof(null === VV || void 0 === VV ? void 0 : VV.losses) ? VV.losses : null
    }

    function QV() {
      const {
        atLoad: VV,
        now: XV,
        unreported: PV
      } = (0, LV.q)(), tV = JSON.stringify(VV) === JSON.stringify(XV) ? "Pc" : `now ${DV(XV)}`;
      uV(`load (${SV.F?"wasm":"js"}, os ${(0,gV.getOperatingSystem)()}): stored loss ${DV(VV)}; ${tV}; cause kept apart ${function(VV,XV){if(null===VV||void 0===VV)return"none";const{reason:PV,at:tV}="object"===typeof VV?VV:{},pV="number"===typeof tV?`
        set $ {
          ((XV - tV) / nV.m).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof PV ? CV(PV, eV.c) : "no reason"
        }, $ {
          pV
        }
        `}((0,TV.k)(),Date.now())}; unreported ${function(VV,XV){if(null===VV||void 0===VV||"object"!==typeof VV)return"none";const PV=VV;return XV.map((VV=>`${VV} ${"number"===typeof PV[VV]?PV[VV]:0}`)).join(", ")}(PV,LV.f)}; webgpu_loss_page ${LV.A}`), uV(`load: ${EV(vV())}; pack expected ${(0,IV.e)(gV.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function oV(VV) {
      aV = VV, uV(function(VV, XV, PV) {
        const tV = VV.setting ? "the setting is on" : (0, sV.b)(VV.packActive, VV.defaultOffForPacks) ? "the pack forces it" : VV.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${lV(VV.useWebGpu)} (${tV}); ${OV(XV)}; webgpu fallback ${null!==PV&&void 0!==PV?PV:"unset"}`
      }(VV, (0, fV.e)(), (0, gV.getWebGpuFallbackReason)()))
    }

    function hV(VV) {
      iV = VV, uV(KV(VV))
    }
    async function qV(VV, XV, tV, pV) {
      const fV = ++zV,
        IV = await async function(VV) {
          var XV, tV;
          const [{
            shaderPackPage: pV,
            harnessShaderPackMode: fV
          }, {
            getShaderPackPolicy: IV
          }, {
            packRunsIn: SV
          }] = await Promise.all([Promise.resolve().then((() => PV(4394))), PV.e(114).then((() => PV(53344))), PV.e(158).then((() => PV(55055)))]), gV = await pV.load();
          if ("none" === gV.status) return null;
          const jV = null !== (XV = fV()) && void 0 !== XV ? XV : IV(VV),
            ZV = "active" === gV.status ? gV.pack.variants : gV.variants,
            cV = SV(ZV, jV);
          return {
            text: `${"active"===gV.status?rV(gV.pack.name,"active",ZV.length):rV(null,`blocked (${gV.messageKey})`,null!==(tV=null===ZV||void 0===ZV?void 0:ZV.length)&&void 0!==tV?tV:null)}; game policy ${jV}, runs in it ${cV?"yes":"no"}`,
            runs: cV
          }
        }(VV);
      if (null === IV) return void(dV.noPack() && uV(`join ${fV}: no shader pack on this page (further joins without one not logged)`));
      const SV = dV.join();
      if ("none" === SV) return;
      if ("cap" === SV) return void uV(`join ${fV}: further joins not logged`);
      const gV = function(VV) {
          switch (VV.status) {
            case "ok":
              return void 0 === VV.couldntRun ? "joined" : `joined without the pack: ${VV.couldntRun}`;
            case "iV":
              return "iV";
            case "failed":
              return `failed: ${VV.messageKey}`
          }
        }(XV),
        jV = ("ok" === XV.status ? XV.couldntRun : "failed" === XV.status ? XV.messageKey : void 0) === WV ? `; cause: ${pV()}` : "";
      "outcome" !== SV ? (uV(`join ${fV}: ${IV.text}`), IV.runs && (uV(`join ${fV}: needs WebGPU; ${tV()}`), uV(`join ${fV}: ${EV(vV())}`)), uV(`join ${fV}: ${gV}${jV}`)) : uV(`join ${fV}: ${gV}${jV}`)
    }

    function GV(VV, XV, PV) {
      var tV;
      const pV = null !== (tV = null === XV || void 0 === XV ? void 0 : XV.isRunning()) && void 0 !== tV && tV;
      return qV(VV, PV, (() => `Lite runtime ${null===XV?"no":"yes, running "+(pV?"yes":"no")}; ${OV((0,fV.e)())}`), (() => function(VV, XV, PV, tV) {
        if (null === VV) return "engine choice not seen";
        if (!VV.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (XV.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, sV.b)(VV.packActive, VV.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!XV.lossStopsPack) return (XV.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${FV(PV,tV)}`
      }(aV, vV(), "ios" === (0, gV.getOperatingSystem)(), BV())))
    }

    function JV(VV, XV, PV) {
      return qV(VV, null !== XV ? {
        status: "failed",
        messageKey: XV
      } : {
        status: "ok",
        couldntRun: null !== PV && void 0 !== PV ? PV : void 0
      }, (() => null === iV ? "pick not seen" : KV(iV)), (() => function(VV, XV, PV, tV) {
        var pV, fV, IV, SV;
        return null === VV ? "pick not seen" : "off_after_loss" === VV.reason ? `off after a loss, ${"pack"===VV.source?FV(PV,tV):`from ${null!==(SV=VV.source)&&void 0!==SV?SV:"none"}`}` : "not_requested" === VV.reason ? `not requested, from ${null!==(IV=VV.source)&&void 0!==IV?IV:"none"} (setting ${XV.setting?"on":"off"})` : `${null!==(pV=VV.reason)&&void 0!==pV?pV:"none"}, from ${null!==(fV=VV.source)&&void 0!==fV?fV:"none"}`
      }(iV, vV(), "ios" === (0, gV.getOperatingSystem)(), BV())))
    }

    function NV(VV, XV, PV) {
      const tV = dV.loss();
      if ("none" === tV) return;
      if ("cap" === tV) return void uV("further losses not logged");
      const pV = vV();
      uV(function(VV, XV, PV, tV) {
        return `loss (${VV}): ${XV}${null===PV?"":` ${CV(PV,UV)}`}; ${tV}`
      }(VV, XV, PV, `stored ${DV((0,LV.q)().now)}; holds ${pV.lossHolds?"yes":"no"}, stops packs ${pV.lossStopsPack?"yes":"no"}`))
    }
  },
  36347: (VV, XV, PV) => {
    function tV(VV, XV) {
      return VV && !XV
    }
    PV.d(XV, {
      b: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);