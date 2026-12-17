export const id = 98;
export const ids = [98];
export const modules = {
  41713: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      noteJsEngine: () => cO,
      noteJsJoin: () => mO,
      noteWasmJoin: () => FO,
      noteWasmPick: () => JO,
      noteWebGpuLoss: () => tO,
      startWebGpuLossDebug: () => rO
    });
    var TO = MO(383),
      SO = MO(13),
      HO = MO(5629),
      IO = MO(5684),
      uO = MO(96),
      kO = MO(102),
      aO = MO(41380),
      QO = MO(27),
      LO = MO(720),
      gO = MO(748),
      zO = MO(741),
      EO = MO(957),
      PO = MO(964),
      xO = MO(990),
      XO = MO(1687),
      pO = MO(390),
      wO = MO(976),
      CO = MO(38855);
    const ZO = 40,
      KO = 160;

    function UO(OO, DO) {
      return `"${(OO.length>DO?`${OO.slice(0,DO)}...`:OO).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function sO(OO) {
      return OO ? "yes" : "no"
    }

    function AO(OO) {
      var DO, MO;
      const TO = OO.storedRenderer;
      return [`loss holds ${sO(OO.lossHolds)}`, `stops packs ${sO(OO.lossStopsPack)}`, `any loss ${sO(OO.anyLoss)}`, `old intel ${sO(OO.oldIntelDriver)}`, `few wasm memories ${sO(OO.fewWasmMemories)}`, `default off for packs ${sO(OO.defaultOffForPacks)}`, `default off reason ${null!==(DO=OO.defaultOffReason)&&void 0!==DO?DO:"none"}`, `setting ${OO.setting?"on":"off"} (stored ${null===OO.settingStored?"unset":OO.settingStored?"on":"off"})`, `renderer url ${null===OO.urlRenderer?"none":UO(OO.urlRenderer,12)}, stored ${null===TO||void 0===TO?"none":UO(String(TO),12)}`, `old intel arm ${OO.oldIntelArm.arm} (seen ${sO(OO.oldIntelArm.seen)}, check ${null!==(MO=OO.oldIntelArm.check)&&void 0!==MO?MO:"none"})`].join(", ")
    }

    function RO(OO) {
      if (null === OO) return "no renderer settled";
      const {
        requested: DO,
        choice: MO,
        source: TO,
        fallbackReason: SO
      } = OO;
      return `renderer requested ${DO}, runs ${MO}, from ${TO}${null===SO?"":`, fell back: ${UO(SO,80)}`}`
    }

    function jO(OO, DO) {
      return OO ? `stopping packs: iOS, ${null!==DO&&void 0!==DO?DO:1} losses in a row within a day` : "stopping packs"
    }

    function eO(OO) {
      var DO, MO, TO;
      return `pick (wasm): backend ${null!==(DO=OO.backend)&&void 0!==DO?DO:"none"}, webgpu fallback ${null!==(MO=OO.reason)&&void 0!==MO?MO:"none"}, from ${null!==(TO=OO.source)&&void 0!==TO?TO:"none"}, storage pull breaks ${sO(OO.storagePullBreaks)}; packs run ${sO("webgpu"===OO.backend)}, else ${OO.noWebGpu}`
    }

    function yO(OO, DO, MO) {
      return `pack ${null===OO?"(name not read)":UO(OO,ZO)} ${DO}${null===MO?"":`, ${MO} variants`}`
    }
    const iO = "shaderPack:failedWebGpuOff",
      YO = new class {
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
    let WO = null,
      fO = null,
      NO = 0;

    function lO(OO) {
      (0, XO.f)("webgpuloss", OO)
    }

    function dO() {
      return {
        lossHolds: (0, PO.F)(),
        lossStopsPack: (0, PO.K)(),
        anyLoss: (0, PO.l)(),
        oldIntelDriver: !0 === QO.g.getItem(LO.H),
        oldIntelArm: {
          seen: (0, zO.n)(),
          arm: gO.b.old_intel_webgpu_v1,
          check: (0, zO.i)()
        },
        fewWasmMemories: (0, EO.b)(),
        defaultOffForPacks: SO.e.isWebGpuDefaultOff(),
        defaultOffReason: SO.e.webGpuDefaultOffReason(),
        settingStored: QO.g.getItem(TO.Bc),
        setting: SO.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: kO.currentUrl.getSearchParam(aO.c),
        storedRenderer: QO.g.getItem(aO.e)
      }
    }

    function qO(OO) {
      return function(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === OO || void 0 === OO) return "none";
        if ("object" !== typeof OO) return `unreadable (${typeof OO})`;
        const SO = OO,
          HO = "number" === typeof SO.at ? SO.at : null,
          IO = ["browser " + (DO ? "this one" : "another"), null === HO ? "no time" : `set ${((MO-HO)/pO.o).toFixed(1)} h ago`, `losses ${"number"===typeof SO.losses?SO.losses:"unset (1)"}${null!==HO&&MO-HO<pO.l?", the last within a day":""}`, `first page ${"hidden"===SO.firstPage||"visible"===SO.firstPage?SO.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof SO.holdStep?SO.holdStep:"unset (1)"}${TO?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== SO.reason || void 0 !== SO.message) {
          const OO = "string" === typeof SO.reason ? UO(SO.reason, wO.c) : "no reason";
          IO.push(`cause ${OO} ${!0===SO.causeSent?"reported":"unreported"}`)
        }
        return IO.join(", ")
      }(OO, function(OO) {
        try {
          return "object" === typeof OO && null !== OO && OO.browser === (0, PO.i)()
        } catch {
          return !1
        }
      }(OO), Date.now(), "ios" === (0, uO.getOperatingSystem)())
    }

    function hO() {
      const OO = (0, PO.r)().now;
      return "number" === typeof(null === OO || void 0 === OO ? void 0 : OO.losses) ? OO.losses : null
    }

    function rO() {
      const {
        atLoad: OO,
        now: DO,
        unreported: MO
      } = (0, PO.r)(), TO = JSON.stringify(OO) === JSON.stringify(DO) ? "LL" : `now ${qO(DO)}`;
      lO(`load (wasm, os ${(0,uO.getOperatingSystem)()}): stored loss ${qO(OO)}; ${TO}; cause kept apart ${function(OO,DO){if(null===OO||void 0===OO)return"none";const{reason:MO,at:TO}="object"===typeof OO?OO:{},SO="number"===typeof TO?`
        set $ {
          ((DO - TO) / pO.o).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof MO ? UO(MO, wO.c) : "no reason"
        }, $ {
          SO
        }
        `}((0,xO.i)(),Date.now())}; unreported ${function(OO,DO){if(null===OO||void 0===OO||"object"!==typeof OO)return"none";const MO=OO;return DO.map((OO=>`${OO} ${"number"===typeof MO[OO]?MO[OO]:0}`)).join(", ")}(MO,PO.f)}; webgpu_loss_page ${PO.I}`), lO(`load: ${AO(dO())}; pack expected ${(0,IO.f)(uO.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function cO(OO) {
      WO = OO, lO(function(OO, DO, MO) {
        const TO = OO.setting ? "the setting is on" : (0, CO.c)(OO.packActive, OO.defaultOffForPacks) ? "the pack forces it" : OO.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${sO(OO.useWebGpu)} (${TO}); ${RO(DO)}; webgpu fallback ${null!==MO&&void 0!==MO?MO:"unset"}`
      }(OO, (0, HO.c)(), (0, uO.getWebGpuFallbackReason)()))
    }

    function JO(OO) {
      fO = OO, lO(eO(OO))
    }
    async function BO(OO, DO, TO, SO) {
      const HO = ++NO,
        IO = await async function(OO) {
          var DO, TO, SO, HO, IO;
          const [{
            shaderPackPage: uO,
            harnessShaderPackMode: kO
          }, {
            getShaderPackPolicy: aO
          }, {
            packRunsIn: QO,
            pagePackRunsIn: LO
          }] = await Promise.all([Promise.resolve().then((() => MO(5637))), MO.e(331).then((() => MO(55421))), MO.e(201).then((() => MO(55426)))]), gO = await uO.load();
          if ("none" === gO.status) return null;
          const zO = null !== (DO = kO()) && void 0 !== DO ? DO : aO(OO),
            EO = "active" === gO.status ? LO(gO.pack, zO) : QO(gO.variants, zO);
          return {
            text: `${"active"===gO.status?yO(gO.pack.name,void 0===gO.pack.builtIn?"active":`active (built in: ${gO.pack.builtIn})`,null!==(TO=null===(SO=gO.pack.variants)||void 0===SO?void 0:SO.length)&&void 0!==TO?TO:null):yO(null,`blocked (${gO.messageKey})`,null!==(HO=null===(IO=gO.variants)||void 0===IO?void 0:IO.length)&&void 0!==HO?HO:null)}; game policy ${zO}, runs in it ${EO?"yes":"no"}`,
            runs: EO
          }
        }(OO);
      if (null === IO) return void(YO.noPack() && lO(`join ${HO}: no shader pack on this page (further joins without one not logged)`));
      const uO = YO.join();
      if ("none" === uO) return;
      if ("cap" === uO) return void lO(`join ${HO}: further joins not logged`);
      const kO = function(OO) {
          switch (OO.status) {
            case "ok":
              return void 0 === OO.couldntRun ? "joined" : `joined without the pack: ${OO.couldntRun}`;
            case "WO":
              return "WO";
            case "failed":
              return `failed: ${OO.messageKey}`
          }
        }(DO),
        aO = ("ok" === DO.status ? DO.couldntRun : "failed" === DO.status ? DO.messageKey : void 0) === iO ? `; cause: ${SO()}` : "";
      "outcome" !== uO ? (lO(`join ${HO}: ${IO.text}`), IO.runs && (lO(`join ${HO}: needs WebGPU; ${TO()}`), lO(`join ${HO}: ${AO(dO())}`)), lO(`join ${HO}: ${kO}${aO}`)) : lO(`join ${HO}: ${kO}${aO}`)
    }

    function mO(OO, DO, MO) {
      var TO;
      const SO = null !== (TO = null === DO || void 0 === DO ? void 0 : DO.isRunning()) && void 0 !== TO && TO;
      return BO(OO, MO, (() => `Lite runtime ${null===DO?"no":"yes, running "+(SO?"yes":"no")}; ${RO((0,HO.c)())}`), (() => function(OO, DO, MO, TO) {
        if (null === OO) return "engine choice not seen";
        if (!OO.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (DO.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, CO.c)(OO.packActive, OO.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!DO.lossStopsPack) return (DO.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${jO(MO,TO)}`
      }(WO, dO(), "ios" === (0, uO.getOperatingSystem)(), hO())))
    }

    function FO(OO, DO, MO) {
      return BO(OO, null !== DO ? {
        status: "failed",
        messageKey: DO
      } : {
        status: "ok",
        couldntRun: null !== MO && void 0 !== MO ? MO : void 0
      }, (() => null === fO ? "pick not seen" : eO(fO)), (() => function(OO, DO, MO, TO) {
        var SO, HO, IO, uO;
        return null === OO ? "pick not seen" : "off_after_loss" === OO.reason ? `off after a loss, ${"pack"===OO.source?jO(MO,TO):`from ${null!==(uO=OO.source)&&void 0!==uO?uO:"none"}`}` : "not_requested" === OO.reason ? `not requested, from ${null!==(IO=OO.source)&&void 0!==IO?IO:"none"} (setting ${DO.setting?"on":"off"})` : `${null!==(SO=OO.reason)&&void 0!==SO?SO:"none"}, from ${null!==(HO=OO.source)&&void 0!==HO?HO:"none"}`
      }(fO, dO(), "ios" === (0, uO.getOperatingSystem)(), hO())))
    }

    function tO(OO, DO, MO) {
      const TO = YO.loss();
      if ("none" === TO) return;
      if ("cap" === TO) return void lO("further losses not logged");
      const SO = dO();
      lO(function(OO, DO, MO, TO) {
        return `loss (${OO}): ${DO}${null===MO?"":` ${UO(MO,KO)}`}; ${TO}`
      }(OO, DO, MO, `stored ${qO((0,PO.r)().now)}; holds ${SO.lossHolds?"yes":"no"}, stops packs ${SO.lossStopsPack?"yes":"no"}`))
    }
  },
  38855: (OO, DO, MO) => {
    function TO(OO, DO) {
      return OO && !DO
    }
    MO.d(DO, {
      c: () => TO
    })
  },
  41380: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      e: () => SO
    });
    const TO = "renderer",
      SO = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);