export const id = 98;
export const ids = [98];
export const modules = {
  42119: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      noteJsEngine: () => TI,
      noteJsJoin: () => OI,
      noteWasmJoin: () => YI,
      noteWasmPick: () => dI,
      noteWebGpuLoss: () => RI,
      startWebGpuLossDebug: () => SI
    });
    var pI = iI(453),
      rI = iI(12),
      mI = iI(5797),
      EI = iI(5848),
      gI = iI(114),
      wI = iI(121),
      MI = iI(41798),
      uI = iI(32),
      xI = iI(828),
      kI = iI(853),
      eI = iI(850),
      PI = iI(1029),
      DI = iI(1042),
      LI = iI(1069),
      XI = iI(1746),
      HI = iI(468),
      qI = iI(1058),
      hI = iI(38871);
    const ZI = 40,
      KI = 160;

    function yI(II, JI) {
      return `"${(II.length>JI?`${II.slice(0,JI)}...`:II).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function cI(II) {
      return II ? "yes" : "no"
    }

    function nI(II) {
      var JI, iI;
      const pI = II.storedRenderer;
      return [`loss holds ${cI(II.lossHolds)}`, `stops packs ${cI(II.lossStopsPack)}`, `any loss ${cI(II.anyLoss)}`, `old intel ${cI(II.oldIntelDriver)}`, `few wasm memories ${cI(II.fewWasmMemories)}`, `default off for packs ${cI(II.defaultOffForPacks)}`, `default off reason ${null!==(JI=II.defaultOffReason)&&void 0!==JI?JI:"none"}`, `setting ${II.setting?"on":"off"} (stored ${null===II.settingStored?"unset":II.settingStored?"on":"off"})`, `renderer url ${null===II.urlRenderer?"none":yI(II.urlRenderer,12)}, stored ${null===pI||void 0===pI?"none":yI(String(pI),12)}`, `old intel arm ${II.oldIntelArm.arm} (seen ${cI(II.oldIntelArm.seen)}, check ${null!==(iI=II.oldIntelArm.check)&&void 0!==iI?iI:"none"})`].join(", ")
    }

    function CI(II) {
      if (null === II) return "no renderer settled";
      const {
        requested: JI,
        choice: iI,
        source: pI,
        fallbackReason: rI
      } = II;
      return `renderer requested ${JI}, runs ${iI}, from ${pI}${null===rI?"":`, fell back: ${yI(rI,80)}`}`
    }

    function FI(II, JI) {
      return II ? `stopping packs: iOS, ${null!==JI&&void 0!==JI?JI:1} losses in a row within a day` : "stopping packs"
    }

    function NI(II) {
      var JI, iI, pI;
      return `pick (wasm): backend ${null!==(JI=II.backend)&&void 0!==JI?JI:"none"}, webgpu fallback ${null!==(iI=II.reason)&&void 0!==iI?iI:"none"}, from ${null!==(pI=II.source)&&void 0!==pI?pI:"none"}, storage pull breaks ${cI(II.storagePullBreaks)}; packs run ${cI("webgpu"===II.backend)}, else ${II.noWebGpu}`
    }

    function AI(II, JI, iI) {
      return `pack ${null===II?"(name not read)":yI(II,ZI)} ${JI}${null===iI?"":`, ${iI} variants`}`
    }
    const VI = "shaderPack:failedWebGpuOff",
      bI = new class {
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
    let WI = null,
      GI = null,
      jI = 0;

    function oI(II) {
      (0, XI.k)("webgpuloss", II)
    }

    function fI() {
      return {
        lossHolds: (0, DI.H)(),
        lossStopsPack: (0, DI.O)(),
        anyLoss: (0, DI.m)(),
        oldIntelDriver: !0 === uI.g.getItem(xI.O),
        oldIntelArm: {
          seen: (0, eI.n)(),
          arm: kI.c.old_intel_webgpu_v1,
          check: (0, eI.g)()
        },
        fewWasmMemories: (0, PI.b)(),
        defaultOffForPacks: rI.d.isWebGpuDefaultOff(),
        defaultOffReason: rI.d.webGpuDefaultOffReason(),
        settingStored: uI.g.getItem(pI.Nc),
        setting: rI.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: wI.currentUrl.getSearchParam(MI.b),
        storedRenderer: uI.g.getItem(MI.f)
      }
    }

    function sI(II) {
      return function(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === II || void 0 === II) return "none";
        if ("object" !== typeof II) return `unreadable (${typeof II})`;
        const rI = II,
          mI = "number" === typeof rI.at ? rI.at : null,
          EI = ["browser " + (JI ? "this one" : "another"), null === mI ? "no time" : `set ${((iI-mI)/HI.l).toFixed(1)} h ago`, `losses ${"number"===typeof rI.losses?rI.losses:"unset (1)"}${null!==mI&&iI-mI<HI.i?", the last within a day":""}`, `first page ${"hidden"===rI.firstPage||"visible"===rI.firstPage?rI.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof rI.holdStep?rI.holdStep:"unset (1)"}${pI?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== rI.reason || void 0 !== rI.message) {
          const II = "string" === typeof rI.reason ? yI(rI.reason, qI.e) : "no reason";
          EI.push(`cause ${II} ${!0===rI.causeSent?"reported":"unreported"}`)
        }
        return EI.join(", ")
      }(II, function(II) {
        try {
          return "object" === typeof II && null !== II && II.browser === (0, DI.i)()
        } catch {
          return !1
        }
      }(II), Date.now(), "ios" === (0, gI.getOperatingSystem)())
    }

    function tI() {
      const II = (0, DI.t)().now;
      return "number" === typeof(null === II || void 0 === II ? void 0 : II.losses) ? II.losses : null
    }

    function SI() {
      const {
        atLoad: II,
        now: JI,
        unreported: iI
      } = (0, DI.t)(), pI = JSON.stringify(II) === JSON.stringify(JI) ? "Px" : `now ${sI(JI)}`;
      oI(`load (wasm, os ${(0,gI.getOperatingSystem)()}): stored loss ${sI(II)}; ${pI}; cause kept apart ${function(II,JI){if(null===II||void 0===II)return"none";const{reason:iI,at:pI}="object"===typeof II?II:{},rI="number"===typeof pI?`
        set $ {
          ((JI - pI) / HI.l).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof iI ? yI(iI, qI.e) : "no reason"
        }, $ {
          rI
        }
        `}((0,LI.i)(),Date.now())}; unreported ${function(II,JI){if(null===II||void 0===II||"object"!==typeof II)return"none";const iI=II;return JI.map((II=>`${II} ${"number"===typeof iI[II]?iI[II]:0}`)).join(", ")}(iI,DI.h)}; webgpu_loss_page ${DI.J}`), oI(`load: ${nI(fI())}; pack expected ${(0,EI.f)(gI.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function TI(II) {
      WI = II, oI(function(II, JI, iI) {
        const pI = II.setting ? "the setting is on" : (0, hI.d)(II.packActive, II.defaultOffForPacks) ? "the pack forces it" : II.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${cI(II.useWebGpu)} (${pI}); ${CI(JI)}; webgpu fallback ${null!==iI&&void 0!==iI?iI:"unset"}`
      }(II, (0, mI.d)(), (0, gI.getWebGpuFallbackReason)()))
    }

    function dI(II) {
      GI = II, oI(NI(II))
    }
    async function aI(II, JI, pI, rI) {
      const mI = ++jI,
        EI = await async function(II) {
          var JI, pI, rI, mI, EI;
          const [{
            shaderPackPage: gI,
            harnessShaderPackMode: wI
          }, {
            getShaderPackPolicy: MI
          }, {
            packRunsIn: uI,
            pagePackRunsIn: xI
          }] = await Promise.all([Promise.resolve().then((() => iI(5802))), iI.e(328).then((() => iI(56046))), iI.e(191).then((() => iI(56089)))]), kI = await gI.load();
          if ("none" === kI.status) return null;
          const eI = null !== (JI = wI()) && void 0 !== JI ? JI : MI(II),
            PI = "active" === kI.status ? xI(kI.pack, eI) : uI(kI.variants, eI);
          return {
            text: `${"active"===kI.status?AI(kI.pack.name,void 0===kI.pack.builtIn?"active":`active (built in: ${kI.pack.builtIn})`,null!==(pI=null===(rI=kI.pack.variants)||void 0===rI?void 0:rI.length)&&void 0!==pI?pI:null):AI(null,`blocked (${kI.messageKey})`,null!==(mI=null===(EI=kI.variants)||void 0===EI?void 0:EI.length)&&void 0!==mI?mI:null)}; game policy ${eI}, runs in it ${PI?"yes":"no"}`,
            runs: PI
          }
        }(II);
      if (null === EI) return void(bI.noPack() && oI(`join ${mI}: no shader pack on this page (further joins without one not logged)`));
      const gI = bI.join();
      if ("none" === gI) return;
      if ("cap" === gI) return void oI(`join ${mI}: further joins not logged`);
      const wI = function(II) {
          switch (II.status) {
            case "ok":
              return void 0 === II.couldntRun ? "joined" : `joined without the pack: ${II.couldntRun}`;
            case "lJ":
              return "lJ";
            case "failed":
              return `failed: ${II.messageKey}`
          }
        }(JI),
        MI = ("ok" === JI.status ? JI.couldntRun : "failed" === JI.status ? JI.messageKey : void 0) === VI ? `; cause: ${rI()}` : "";
      "outcome" !== gI ? (oI(`join ${mI}: ${EI.text}`), EI.runs && (oI(`join ${mI}: needs WebGPU; ${pI()}`), oI(`join ${mI}: ${nI(fI())}`)), oI(`join ${mI}: ${wI}${MI}`)) : oI(`join ${mI}: ${wI}${MI}`)
    }

    function OI(II, JI, iI) {
      var pI;
      const rI = null !== (pI = null === JI || void 0 === JI ? void 0 : JI.isRunning()) && void 0 !== pI && pI;
      return aI(II, iI, (() => `Lite runtime ${null===JI?"no":"yes, running "+(rI?"yes":"no")}; ${CI((0,mI.d)())}`), (() => function(II, JI, iI, pI) {
        if (null === II) return "engine choice not seen";
        if (!II.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (JI.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, hI.d)(II.packActive, II.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!JI.lossStopsPack) return (JI.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${FI(iI,pI)}`
      }(WI, fI(), "ios" === (0, gI.getOperatingSystem)(), tI())))
    }

    function YI(II, JI, iI) {
      return aI(II, null !== JI ? {
        status: "failed",
        messageKey: JI
      } : {
        status: "ok",
        couldntRun: null !== iI && void 0 !== iI ? iI : void 0
      }, (() => null === GI ? "pick not seen" : NI(GI)), (() => function(II, JI, iI, pI) {
        var rI, mI, EI, gI;
        return null === II ? "pick not seen" : "off_after_loss" === II.reason ? `off after a loss, ${"pack"===II.source?FI(iI,pI):`from ${null!==(gI=II.source)&&void 0!==gI?gI:"none"}`}` : "not_requested" === II.reason ? `not requested, from ${null!==(EI=II.source)&&void 0!==EI?EI:"none"} (setting ${JI.setting?"on":"off"})` : `${null!==(rI=II.reason)&&void 0!==rI?rI:"none"}, from ${null!==(mI=II.source)&&void 0!==mI?mI:"none"}`
      }(GI, fI(), "ios" === (0, gI.getOperatingSystem)(), tI())))
    }

    function RI(II, JI, iI) {
      const pI = bI.loss();
      if ("none" === pI) return;
      if ("cap" === pI) return void oI("further losses not logged");
      const rI = fI();
      oI(function(II, JI, iI, pI) {
        return `loss (${II}): ${JI}${null===iI?"":` ${yI(iI,KI)}`}; ${pI}`
      }(II, JI, iI, `stored ${sI((0,DI.t)().now)}; holds ${rI.lossHolds?"yes":"no"}, stops packs ${rI.lossStopsPack?"yes":"no"}`))
    }
  },
  38871: (II, JI, iI) => {
    function pI(II, JI) {
      return II && !JI
    }
    iI.d(JI, {
      d: () => pI
    })
  },
  41798: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      f: () => rI
    });
    const pI = "renderer",
      rI = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);