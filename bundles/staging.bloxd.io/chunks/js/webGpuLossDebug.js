export const id = 93;
export const ids = [93];
export const modules = {
  41350: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      noteJsEngine: () => EY,
      noteJsJoin: () => IY,
      noteWasmJoin: () => sY,
      noteWasmPick: () => UY,
      noteWebGpuLoss: () => nY,
      startWebGpuLossDebug: () => tY
    });
    var lY = bY(438),
      HY = bY(16),
      vY = bY(5466),
      qY = bY(5529),
      BY = bY(105),
      VY = bY(118),
      yY = bY(40997),
      pY = bY(29),
      ZY = bY(789),
      fY = bY(1021),
      CY = bY(1033),
      oY = bY(1055),
      FY = bY(1688),
      xY = bY(446),
      KY = bY(1048),
      eY = bY(38198);
    const DY = 40,
      GY = 160;

    function AY(YY, QY) {
      return `"${(YY.length>QY?`${YY.slice(0,QY)}...`:YY).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function LY(YY) {
      return YY ? "yes" : "no"
    }

    function mY(YY) {
      var QY;
      const bY = YY.storedRenderer;
      return [`loss holds ${LY(YY.lossHolds)}`, `stops packs ${LY(YY.lossStopsPack)}`, `any loss ${LY(YY.anyLoss)}`, `old intel ${LY(YY.oldIntelDriver)}`, `few wasm memories ${LY(YY.fewWasmMemories)}`, `default off for packs ${LY(YY.defaultOffForPacks)}`, `default off reason ${null!==(QY=YY.defaultOffReason)&&void 0!==QY?QY:"none"}`, `setting ${YY.setting?"on":"off"} (stored ${null===YY.settingStored?"unset":YY.settingStored?"on":"off"})`, `renderer url ${null===YY.urlRenderer?"none":AY(YY.urlRenderer,12)}, stored ${null===bY||void 0===bY?"none":AY(String(bY),12)}`].join(", ")
    }

    function PY(YY) {
      if (null === YY) return "no renderer settled";
      const {
        requested: QY,
        choice: bY,
        source: lY,
        fallbackReason: HY
      } = YY;
      return `renderer requested ${QY}, runs ${bY}, from ${lY}${null===HY?"":`, fell back: ${AY(HY,80)}`}`
    }

    function rY(YY, QY) {
      return YY ? `stopping packs: iOS, ${null!==QY&&void 0!==QY?QY:1} losses in a row within a day` : "stopping packs"
    }

    function jY(YY) {
      var QY, bY, lY;
      return `pick (wasm): backend ${null!==(QY=YY.backend)&&void 0!==QY?QY:"none"}, webgpu fallback ${null!==(bY=YY.reason)&&void 0!==bY?bY:"none"}, from ${null!==(lY=YY.source)&&void 0!==lY?lY:"none"}, storage pull breaks ${LY(YY.storagePullBreaks)}; packs run ${LY("webgpu"===YY.backend)}, else ${YY.noWebGpu}`
    }

    function cY(YY, QY, bY) {
      return `pack ${null===YY?"(name not read)":AY(YY,DY)} ${QY}${null===bY?"":`, ${bY} variants`}`
    }
    const hY = "shaderPack:failedWebGpuOff",
      wY = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const YY = !this.noPackSaid;
          return this.noPackSaid = !0, YY
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let dY = null,
      gY = null,
      zY = 0;

    function iY(YY) {
      (0, FY.j)("webgpuloss", YY)
    }

    function uY() {
      return {
        lossHolds: (0, CY.D)(),
        lossStopsPack: (0, CY.M)(),
        anyLoss: (0, CY.l)(),
        oldIntelDriver: !0 === pY.k.getItem(ZY.J),
        fewWasmMemories: (0, fY.c)(),
        defaultOffForPacks: HY.d.isWebGpuDefaultOff(),
        defaultOffReason: HY.d.webGpuDefaultOffReason(),
        settingStored: pY.k.getItem(lY.vc),
        setting: HY.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: VY.currentUrl.getSearchParam(yY.d),
        storedRenderer: pY.k.getItem(yY.h)
      }
    }

    function OY(YY) {
      return function(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === YY || void 0 === YY) return "none";
        if ("object" !== typeof YY) return `unreadable (${typeof YY})`;
        const HY = YY,
          vY = "number" === typeof HY.at ? HY.at : null,
          qY = ["browser " + (QY ? "this one" : "another"), null === vY ? "no time" : `set ${((bY-vY)/xY.m).toFixed(1)} h ago`, `losses ${"number"===typeof HY.losses?HY.losses:"unset (1)"}${null!==vY&&bY-vY<xY.i?", the last within a day":""}`, `first page ${"hidden"===HY.firstPage||"visible"===HY.firstPage?HY.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof HY.holdStep?HY.holdStep:"unset (1)"}${lY?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== HY.reason || void 0 !== HY.message) {
          const YY = "string" === typeof HY.reason ? AY(HY.reason, KY.e) : "no reason";
          qY.push(`cause ${YY} ${!0===HY.causeSent?"reported":"unreported"}`)
        }
        return qY.join(", ")
      }(YY, function(YY) {
        try {
          return "object" === typeof YY && null !== YY && YY.browser === (0, CY.k)()
        } catch {
          return !1
        }
      }(YY), Date.now(), "ios" === (0, BY.getOperatingSystem)())
    }

    function WY() {
      const YY = (0, CY.r)().now;
      return "number" === typeof(null === YY || void 0 === YY ? void 0 : YY.losses) ? YY.losses : null
    }

    function tY() {
      const {
        atLoad: YY,
        now: QY,
        unreported: bY
      } = (0, CY.r)(), lY = JSON.stringify(YY) === JSON.stringify(QY) ? "kp" : `now ${OY(QY)}`;
      iY(`load (wasm, os ${(0,BY.getOperatingSystem)()}): stored loss ${OY(YY)}; ${lY}; cause kept apart ${function(YY,QY){if(null===YY||void 0===YY)return"none";const{reason:bY,at:lY}="object"===typeof YY?YY:{},HY="number"===typeof lY?`
        set $ {
          ((QY - lY) / xY.m).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof bY ? AY(bY, KY.e) : "no reason"
        }, $ {
          HY
        }
        `}((0,oY.j)(),Date.now())}; unreported ${function(YY,QY){if(null===YY||void 0===YY||"object"!==typeof YY)return"none";const bY=YY;return QY.map((YY=>`${YY} ${"number"===typeof bY[YY]?bY[YY]:0}`)).join(", ")}(bY,CY.g)}; webgpu_loss_page ${CY.F}`), iY(`load: ${mY(uY())}; pack expected ${(0,qY.g)(BY.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function EY(YY) {
      dY = YY, iY(function(YY, QY, bY) {
        const lY = YY.setting ? "the setting is on" : (0, eY.d)(YY.packActive, YY.defaultOffForPacks) ? "the pack forces it" : YY.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${LY(YY.useWebGpu)} (${lY}); ${PY(QY)}; webgpu fallback ${null!==bY&&void 0!==bY?bY:"unset"}`
      }(YY, (0, vY.b)(), (0, BY.getWebGpuFallbackReason)()))
    }

    function UY(YY) {
      gY = YY, iY(jY(YY))
    }
    async function NY(YY, QY, lY, HY) {
      const vY = ++zY,
        qY = await async function(YY) {
          var QY, lY, HY, vY, qY;
          const [{
            shaderPackPage: BY,
            harnessShaderPackMode: VY
          }, {
            getShaderPackPolicy: yY
          }, {
            packRunsIn: pY,
            pagePackRunsIn: ZY
          }] = await Promise.all([Promise.resolve().then((() => bY(5470))), bY.e(124).then((() => bY(54407))), bY.e(180).then((() => bY(54737)))]), fY = await BY.load();
          if ("none" === fY.status) return null;
          const CY = null !== (QY = VY()) && void 0 !== QY ? QY : yY(YY),
            oY = "active" === fY.status ? ZY(fY.pack, CY) : pY(fY.variants, CY);
          return {
            text: `${"active"===fY.status?cY(fY.pack.name,void 0===fY.pack.builtIn?"active":`active (built in: ${fY.pack.builtIn})`,null!==(lY=null===(HY=fY.pack.variants)||void 0===HY?void 0:HY.length)&&void 0!==lY?lY:null):cY(null,`blocked (${fY.messageKey})`,null!==(vY=null===(qY=fY.variants)||void 0===qY?void 0:qY.length)&&void 0!==vY?vY:null)}; game policy ${CY}, runs in it ${oY?"yes":"no"}`,
            runs: oY
          }
        }(YY);
      if (null === qY) return void(wY.noPack() && iY(`join ${vY}: no shader pack on this page (further joins without one not logged)`));
      const BY = wY.join();
      if ("none" === BY) return;
      if ("cap" === BY) return void iY(`join ${vY}: further joins not logged`);
      const VY = function(YY) {
          switch (YY.status) {
            case "ok":
              return void 0 === YY.couldntRun ? "joined" : `joined without the pack: ${YY.couldntRun}`;
            case "iQ":
              return "iQ";
            case "failed":
              return `failed: ${YY.messageKey}`
          }
        }(QY),
        yY = ("ok" === QY.status ? QY.couldntRun : "failed" === QY.status ? QY.messageKey : void 0) === hY ? `; cause: ${HY()}` : "";
      "outcome" !== BY ? (iY(`join ${vY}: ${qY.text}`), qY.runs && (iY(`join ${vY}: needs WebGPU; ${lY()}`), iY(`join ${vY}: ${mY(uY())}`)), iY(`join ${vY}: ${VY}${yY}`)) : iY(`join ${vY}: ${VY}${yY}`)
    }

    function IY(YY, QY, bY) {
      var lY;
      const HY = null !== (lY = null === QY || void 0 === QY ? void 0 : QY.isRunning()) && void 0 !== lY && lY;
      return NY(YY, bY, (() => `Lite runtime ${null===QY?"no":"yes, running "+(HY?"yes":"no")}; ${PY((0,vY.b)())}`), (() => function(YY, QY, bY, lY) {
        if (null === YY) return "engine choice not seen";
        if (!YY.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (QY.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, eY.d)(YY.packActive, YY.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!QY.lossStopsPack) return (QY.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${rY(bY,lY)}`
      }(dY, uY(), "ios" === (0, BY.getOperatingSystem)(), WY())))
    }

    function sY(YY, QY, bY) {
      return NY(YY, null !== QY ? {
        status: "failed",
        messageKey: QY
      } : {
        status: "ok",
        couldntRun: null !== bY && void 0 !== bY ? bY : void 0
      }, (() => null === gY ? "pick not seen" : jY(gY)), (() => function(YY, QY, bY, lY) {
        var HY, vY, qY, BY;
        return null === YY ? "pick not seen" : "off_after_loss" === YY.reason ? `off after a loss, ${"pack"===YY.source?rY(bY,lY):`from ${null!==(BY=YY.source)&&void 0!==BY?BY:"none"}`}` : "not_requested" === YY.reason ? `not requested, from ${null!==(qY=YY.source)&&void 0!==qY?qY:"none"} (setting ${QY.setting?"on":"off"})` : `${null!==(HY=YY.reason)&&void 0!==HY?HY:"none"}, from ${null!==(vY=YY.source)&&void 0!==vY?vY:"none"}`
      }(gY, uY(), "ios" === (0, BY.getOperatingSystem)(), WY())))
    }

    function nY(YY, QY, bY) {
      const lY = wY.loss();
      if ("none" === lY) return;
      if ("cap" === lY) return void iY("further losses not logged");
      const HY = uY();
      iY(function(YY, QY, bY, lY) {
        return `loss (${YY}): ${QY}${null===bY?"":` ${AY(bY,GY)}`}; ${lY}`
      }(YY, QY, bY, `stored ${OY((0,CY.r)().now)}; holds ${HY.lossHolds?"yes":"no"}, stops packs ${HY.lossStopsPack?"yes":"no"}`))
    }
  },
  38198: (YY, QY, bY) => {
    function lY(YY, QY) {
      return YY && !QY
    }
    bY.d(QY, {
      d: () => lY
    })
  },
  40997: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      h: () => HY
    });
    const lY = "renderer",
      HY = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);