export const id = 98;
export const ids = [98];
export const modules = {
  41662: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      noteJsEngine: () => yw,
      noteJsJoin: () => Tw,
      noteWasmJoin: () => Jw,
      noteWasmPick: () => Rw,
      noteWebGpuLoss: () => Vw,
      startWebGpuLossDebug: () => Cw
    });
    var Fw = Uw(459),
      Dw = Uw(18),
      uw = Uw(5676),
      jw = Uw(5742),
      pw = Uw(127),
      ow = Uw(142),
      Lw = Uw(41301),
      Kw = Uw(36),
      tw = Uw(836),
      ew = Uw(849),
      Qw = Uw(842),
      hw = Uw(1037),
      Ew = Uw(1045),
      Zw = Uw(1073),
      gw = Uw(1691),
      Ww = Uw(472),
      nw = Uw(1060),
      sw = Uw(38503);
    const aw = 40,
      Aw = 160;

    function lw(ww, Pw) {
      return `"${(ww.length>Pw?`${ww.slice(0,Pw)}...`:ww).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function dw(ww) {
      return ww ? "yes" : "no"
    }

    function Hw(ww) {
      var Pw, Uw;
      const Fw = ww.storedRenderer;
      return [`loss holds ${dw(ww.lossHolds)}`, `stops packs ${dw(ww.lossStopsPack)}`, `any loss ${dw(ww.anyLoss)}`, `old intel ${dw(ww.oldIntelDriver)}`, `few wasm memories ${dw(ww.fewWasmMemories)}`, `default off for packs ${dw(ww.defaultOffForPacks)}`, `default off reason ${null!==(Pw=ww.defaultOffReason)&&void 0!==Pw?Pw:"none"}`, `setting ${ww.setting?"on":"off"} (stored ${null===ww.settingStored?"unset":ww.settingStored?"on":"off"})`, `renderer url ${null===ww.urlRenderer?"none":lw(ww.urlRenderer,12)}, stored ${null===Fw||void 0===Fw?"none":lw(String(Fw),12)}`, `old intel arm ${ww.oldIntelArm.arm} (seen ${dw(ww.oldIntelArm.seen)}, check ${null!==(Uw=ww.oldIntelArm.check)&&void 0!==Uw?Uw:"none"})`].join(", ")
    }

    function qw(ww) {
      if (null === ww) return "no renderer settled";
      const {
        requested: Pw,
        choice: Uw,
        source: Fw,
        fallbackReason: Dw
      } = ww;
      return `renderer requested ${Pw}, runs ${Uw}, from ${Fw}${null===Dw?"":`, fell back: ${lw(Dw,80)}`}`
    }

    function Mw(ww, Pw) {
      return ww ? `stopping packs: iOS, ${null!==Pw&&void 0!==Pw?Pw:1} losses in a row within a day` : "stopping packs"
    }

    function mw(ww) {
      var Pw, Uw, Fw;
      return `pick (wasm): backend ${null!==(Pw=ww.backend)&&void 0!==Pw?Pw:"none"}, webgpu fallback ${null!==(Uw=ww.reason)&&void 0!==Uw?Uw:"none"}, from ${null!==(Fw=ww.source)&&void 0!==Fw?Fw:"none"}, storage pull breaks ${dw(ww.storagePullBreaks)}; packs run ${dw("webgpu"===ww.backend)}, else ${ww.noWebGpu}`
    }

    function fw(ww, Pw, Uw) {
      return `pack ${null===ww?"(name not read)":lw(ww,aw)} ${Pw}${null===Uw?"":`, ${Uw} variants`}`
    }
    const Bw = "shaderPack:failedWebGpuOff",
      zw = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const ww = !this.noPackSaid;
          return this.noPackSaid = !0, ww
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Yw = null,
      Sw = null,
      iw = 0;

    function kw(ww) {
      (0, gw.i)("webgpuloss", ww)
    }

    function xw() {
      return {
        lossHolds: (0, Ew.H)(),
        lossStopsPack: (0, Ew.Q)(),
        anyLoss: (0, Ew.m)(),
        oldIntelDriver: !0 === Kw.h.getItem(tw.T),
        oldIntelArm: {
          seen: (0, Qw.p)(),
          arm: ew.c.old_intel_webgpu_v1,
          check: (0, Qw.k)()
        },
        fewWasmMemories: (0, hw.c)(),
        defaultOffForPacks: Dw.d.isWebGpuDefaultOff(),
        defaultOffReason: Dw.d.webGpuDefaultOffReason(),
        settingStored: Kw.h.getItem(Fw.Bc),
        setting: Dw.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: ow.currentUrl.getSearchParam(Lw.e),
        storedRenderer: Kw.h.getItem(Lw.f)
      }
    }

    function Gw(ww) {
      return function(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ww || void 0 === ww) return "none";
        if ("object" !== typeof ww) return `unreadable (${typeof ww})`;
        const Dw = ww,
          uw = "number" === typeof Dw.at ? Dw.at : null,
          jw = ["browser " + (Pw ? "this one" : "another"), null === uw ? "no time" : `set ${((Uw-uw)/Ww.h).toFixed(1)} h ago`, `losses ${"number"===typeof Dw.losses?Dw.losses:"unset (1)"}${null!==uw&&Uw-uw<Ww.f?", the last within a day":""}`, `first page ${"hidden"===Dw.firstPage||"visible"===Dw.firstPage?Dw.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Dw.holdStep?Dw.holdStep:"unset (1)"}${Fw?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Dw.reason || void 0 !== Dw.message) {
          const ww = "string" === typeof Dw.reason ? lw(Dw.reason, nw.b) : "no reason";
          jw.push(`cause ${ww} ${!0===Dw.causeSent?"reported":"unreported"}`)
        }
        return jw.join(", ")
      }(ww, function(ww) {
        try {
          return "object" === typeof ww && null !== ww && ww.browser === (0, Ew.i)()
        } catch {
          return !1
        }
      }(ww), Date.now(), "ios" === (0, pw.getOperatingSystem)())
    }

    function vw() {
      const ww = (0, Ew.u)().now;
      return "number" === typeof(null === ww || void 0 === ww ? void 0 : ww.losses) ? ww.losses : null
    }

    function Cw() {
      const {
        atLoad: ww,
        now: Pw,
        unreported: Uw
      } = (0, Ew.u)(), Fw = JSON.stringify(ww) === JSON.stringify(Pw) ? "Qt" : `now ${Gw(Pw)}`;
      kw(`load (wasm, os ${(0,pw.getOperatingSystem)()}): stored loss ${Gw(ww)}; ${Fw}; cause kept apart ${function(ww,Pw){if(null===ww||void 0===ww)return"none";const{reason:Uw,at:Fw}="object"===typeof ww?ww:{},Dw="number"===typeof Fw?`
        set $ {
          ((Pw - Fw) / Ww.h).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Uw ? lw(Uw, nw.b) : "no reason"
        }, $ {
          Dw
        }
        `}((0,Zw.g)(),Date.now())}; unreported ${function(ww,Pw){if(null===ww||void 0===ww||"object"!==typeof ww)return"none";const Uw=ww;return Pw.map((ww=>`${ww} ${"number"===typeof Uw[ww]?Uw[ww]:0}`)).join(", ")}(Uw,Ew.g)}; webgpu_loss_page ${Ew.L}`), kw(`load: ${Hw(xw())}; pack expected ${(0,jw.h)(pw.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function yw(ww) {
      Yw = ww, kw(function(ww, Pw, Uw) {
        const Fw = ww.setting ? "the setting is on" : (0, sw.c)(ww.packActive, ww.defaultOffForPacks) ? "the pack forces it" : ww.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${dw(ww.useWebGpu)} (${Fw}); ${qw(Pw)}; webgpu fallback ${null!==Uw&&void 0!==Uw?Uw:"unset"}`
      }(ww, (0, uw.e)(), (0, pw.getWebGpuFallbackReason)()))
    }

    function Rw(ww) {
      Sw = ww, kw(mw(ww))
    }
    async function Ow(ww, Pw, Fw, Dw) {
      const uw = ++iw,
        jw = await async function(ww) {
          var Pw, Fw, Dw, uw, jw;
          const [{
            shaderPackPage: pw,
            harnessShaderPackMode: ow
          }, {
            getShaderPackPolicy: Lw
          }, {
            packRunsIn: Kw,
            pagePackRunsIn: tw
          }] = await Promise.all([Promise.resolve().then((() => Uw(5685))), Uw.e(328).then((() => Uw(55288))), Uw.e(191).then((() => Uw(55334)))]), ew = await pw.load();
          if ("none" === ew.status) return null;
          const Qw = null !== (Pw = ow()) && void 0 !== Pw ? Pw : Lw(ww),
            hw = "active" === ew.status ? tw(ew.pack, Qw) : Kw(ew.variants, Qw);
          return {
            text: `${"active"===ew.status?fw(ew.pack.name,void 0===ew.pack.builtIn?"active":`active (built in: ${ew.pack.builtIn})`,null!==(Fw=null===(Dw=ew.pack.variants)||void 0===Dw?void 0:Dw.length)&&void 0!==Fw?Fw:null):fw(null,`blocked (${ew.messageKey})`,null!==(uw=null===(jw=ew.variants)||void 0===jw?void 0:jw.length)&&void 0!==uw?uw:null)}; game policy ${Qw}, runs in it ${hw?"yes":"no"}`,
            runs: hw
          }
        }(ww);
      if (null === jw) return void(zw.noPack() && kw(`join ${uw}: no shader pack on this page (further joins without one not logged)`));
      const pw = zw.join();
      if ("none" === pw) return;
      if ("cap" === pw) return void kw(`join ${uw}: further joins not logged`);
      const ow = function(ww) {
          switch (ww.status) {
            case "ok":
              return void 0 === ww.couldntRun ? "joined" : `joined without the pack: ${ww.couldntRun}`;
            case "bP":
              return "bP";
            case "failed":
              return `failed: ${ww.messageKey}`
          }
        }(Pw),
        Lw = ("ok" === Pw.status ? Pw.couldntRun : "failed" === Pw.status ? Pw.messageKey : void 0) === Bw ? `; cause: ${Dw()}` : "";
      "outcome" !== pw ? (kw(`join ${uw}: ${jw.text}`), jw.runs && (kw(`join ${uw}: needs WebGPU; ${Fw()}`), kw(`join ${uw}: ${Hw(xw())}`)), kw(`join ${uw}: ${ow}${Lw}`)) : kw(`join ${uw}: ${ow}${Lw}`)
    }

    function Tw(ww, Pw, Uw) {
      var Fw;
      const Dw = null !== (Fw = null === Pw || void 0 === Pw ? void 0 : Pw.isRunning()) && void 0 !== Fw && Fw;
      return Ow(ww, Uw, (() => `Lite runtime ${null===Pw?"no":"yes, running "+(Dw?"yes":"no")}; ${qw((0,uw.e)())}`), (() => function(ww, Pw, Uw, Fw) {
        if (null === ww) return "engine choice not seen";
        if (!ww.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Pw.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, sw.c)(ww.packActive, ww.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Pw.lossStopsPack) return (Pw.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Mw(Uw,Fw)}`
      }(Yw, xw(), "ios" === (0, pw.getOperatingSystem)(), vw())))
    }

    function Jw(ww, Pw, Uw) {
      return Ow(ww, null !== Pw ? {
        status: "failed",
        messageKey: Pw
      } : {
        status: "ok",
        couldntRun: null !== Uw && void 0 !== Uw ? Uw : void 0
      }, (() => null === Sw ? "pick not seen" : mw(Sw)), (() => function(ww, Pw, Uw, Fw) {
        var Dw, uw, jw, pw;
        return null === ww ? "pick not seen" : "off_after_loss" === ww.reason ? `off after a loss, ${"pack"===ww.source?Mw(Uw,Fw):`from ${null!==(pw=ww.source)&&void 0!==pw?pw:"none"}`}` : "not_requested" === ww.reason ? `not requested, from ${null!==(jw=ww.source)&&void 0!==jw?jw:"none"} (setting ${Pw.setting?"on":"off"})` : `${null!==(Dw=ww.reason)&&void 0!==Dw?Dw:"none"}, from ${null!==(uw=ww.source)&&void 0!==uw?uw:"none"}`
      }(Sw, xw(), "ios" === (0, pw.getOperatingSystem)(), vw())))
    }

    function Vw(ww, Pw, Uw) {
      const Fw = zw.loss();
      if ("none" === Fw) return;
      if ("cap" === Fw) return void kw("further losses not logged");
      const Dw = xw();
      kw(function(ww, Pw, Uw, Fw) {
        return `loss (${ww}): ${Pw}${null===Uw?"":` ${lw(Uw,Aw)}`}; ${Fw}`
      }(ww, Pw, Uw, `stored ${Gw((0,Ew.u)().now)}; holds ${Dw.lossHolds?"yes":"no"}, stops packs ${Dw.lossStopsPack?"yes":"no"}`))
    }
  },
  38503: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return ww && !Pw
    }
    Uw.d(Pw, {
      c: () => Fw
    })
  },
  41301: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Dw
    });
    const Fw = "renderer",
      Dw = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);