export const id = 98;
export const ids = [98];
export const modules = {
  41879: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      noteJsEngine: () => Vk,
      noteJsJoin: () => Pk,
      noteWasmJoin: () => mk,
      noteWasmPick: () => sk,
      noteWebGpuLoss: () => hk,
      startWebGpuLossDebug: () => ik
    });
    var rk = jk(460),
      Yk = jk(21),
      Qk = jk(5706),
      wk = jk(5769),
      Tk = jk(117),
      ck = jk(132),
      yk = jk(41561),
      Uk = jk(39),
      Ak = jk(798),
      Ck = jk(817),
      Ek = jk(810),
      Gk = jk(1026),
      Lk = jk(1032),
      Dk = jk(1057),
      bk = jk(1720),
      Bk = jk(472),
      Ik = jk(1047),
      dk = jk(39008);
    const lk = 40,
      Sk = 160;

    function qk(kk, Rk) {
      return `"${(kk.length>Rk?`${kk.slice(0,Rk)}...`:kk).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function nk(kk) {
      return kk ? "yes" : "no"
    }

    function Kk(kk) {
      var Rk, jk;
      const rk = kk.storedRenderer;
      return [`loss holds ${nk(kk.lossHolds)}`, `stops packs ${nk(kk.lossStopsPack)}`, `any loss ${nk(kk.anyLoss)}`, `old intel ${nk(kk.oldIntelDriver)}`, `few wasm memories ${nk(kk.fewWasmMemories)}`, `default off for packs ${nk(kk.defaultOffForPacks)}`, `default off reason ${null!==(Rk=kk.defaultOffReason)&&void 0!==Rk?Rk:"none"}`, `setting ${kk.setting?"on":"off"} (stored ${null===kk.settingStored?"unset":kk.settingStored?"on":"off"})`, `renderer url ${null===kk.urlRenderer?"none":qk(kk.urlRenderer,12)}, stored ${null===rk||void 0===rk?"none":qk(String(rk),12)}`, `old intel arm ${kk.oldIntelArm.arm} (seen ${nk(kk.oldIntelArm.seen)}, check ${null!==(jk=kk.oldIntelArm.check)&&void 0!==jk?jk:"none"})`].join(", ")
    }

    function ak(kk) {
      if (null === kk) return "no renderer settled";
      const {
        requested: Rk,
        choice: jk,
        source: rk,
        fallbackReason: Yk
      } = kk;
      return `renderer requested ${Rk}, runs ${jk}, from ${rk}${null===Yk?"":`, fell back: ${qk(Yk,80)}`}`
    }

    function pk(kk, Rk) {
      return kk ? `stopping packs: iOS, ${null!==Rk&&void 0!==Rk?Rk:1} losses in a row within a day` : "stopping packs"
    }

    function zk(kk) {
      var Rk, jk, rk;
      return `pick (wasm): backend ${null!==(Rk=kk.backend)&&void 0!==Rk?Rk:"none"}, webgpu fallback ${null!==(jk=kk.reason)&&void 0!==jk?jk:"none"}, from ${null!==(rk=kk.source)&&void 0!==rk?rk:"none"}, storage pull breaks ${nk(kk.storagePullBreaks)}; packs run ${nk("webgpu"===kk.backend)}, else ${kk.noWebGpu}`
    }

    function Fk(kk, Rk, jk) {
      return `pack ${null===kk?"(name not read)":qk(kk,lk)} ${Rk}${null===jk?"":`, ${jk} variants`}`
    }
    const Hk = "shaderPack:failedWebGpuOff",
      Zk = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const kk = !this.noPackSaid;
          return this.noPackSaid = !0, kk
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let tk = null,
      Xk = null,
      xk = 0;

    function Jk(kk) {
      (0, bk.k)("webgpuloss", kk)
    }

    function Nk() {
      return {
        lossHolds: (0, Lk.F)(),
        lossStopsPack: (0, Lk.J)(),
        anyLoss: (0, Lk.m)(),
        oldIntelDriver: !0 === Uk.k.getItem(Ak.S),
        oldIntelArm: {
          seen: (0, Ek.t)(),
          arm: Ck.c.old_intel_webgpu_v1,
          check: (0, Ek.o)()
        },
        fewWasmMemories: (0, Gk.d)(),
        defaultOffForPacks: Yk.c.isWebGpuDefaultOff(),
        defaultOffReason: Yk.c.webGpuDefaultOffReason(),
        settingStored: Uk.k.getItem(rk.wc),
        setting: Yk.c.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: ck.currentUrl.getSearchParam(yk.e),
        storedRenderer: Uk.k.getItem(yk.i)
      }
    }

    function vk(kk) {
      return function(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === kk || void 0 === kk) return "none";
        if ("object" !== typeof kk) return `unreadable (${typeof kk})`;
        const Yk = kk,
          Qk = "number" === typeof Yk.at ? Yk.at : null,
          wk = ["browser " + (Rk ? "this one" : "another"), null === Qk ? "no time" : `set ${((jk-Qk)/Bk.p).toFixed(1)} h ago`, `losses ${"number"===typeof Yk.losses?Yk.losses:"unset (1)"}${null!==Qk&&jk-Qk<Bk.m?", the last within a day":""}`, `first page ${"hidden"===Yk.firstPage||"visible"===Yk.firstPage?Yk.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Yk.holdStep?Yk.holdStep:"unset (1)"}${rk?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Yk.reason || void 0 !== Yk.message) {
          const kk = "string" === typeof Yk.reason ? qk(Yk.reason, Ik.d) : "no reason";
          wk.push(`cause ${kk} ${!0===Yk.causeSent?"reported":"unreported"}`)
        }
        return wk.join(", ")
      }(kk, function(kk) {
        try {
          return "object" === typeof kk && null !== kk && kk.browser === (0, Lk.j)()
        } catch {
          return !1
        }
      }(kk), Date.now(), "ios" === (0, Tk.getOperatingSystem)())
    }

    function fk() {
      const kk = (0, Lk.t)().now;
      return "number" === typeof(null === kk || void 0 === kk ? void 0 : kk.losses) ? kk.losses : null
    }

    function ik() {
      const {
        atLoad: kk,
        now: Rk,
        unreported: jk
      } = (0, Lk.t)(), rk = JSON.stringify(kk) === JSON.stringify(Rk) ? "DA" : `now ${vk(Rk)}`;
      Jk(`load (wasm, os ${(0,Tk.getOperatingSystem)()}): stored loss ${vk(kk)}; ${rk}; cause kept apart ${function(kk,Rk){if(null===kk||void 0===kk)return"none";const{reason:jk,at:rk}="object"===typeof kk?kk:{},Yk="number"===typeof rk?`
        set $ {
          ((Rk - rk) / Bk.p).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof jk ? qk(jk, Ik.d) : "no reason"
        }, $ {
          Yk
        }
        `}((0,Dk.f)(),Date.now())}; unreported ${function(kk,Rk){if(null===kk||void 0===kk||"object"!==typeof kk)return"none";const jk=kk;return Rk.map((kk=>`${kk} ${"number"===typeof jk[kk]?jk[kk]:0}`)).join(", ")}(jk,Lk.f)}; webgpu_loss_page ${Lk.H}`), Jk(`load: ${Kk(Nk())}; pack expected ${(0,wk.g)(Tk.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Vk(kk) {
      tk = kk, Jk(function(kk, Rk, jk) {
        const rk = kk.setting ? "the setting is on" : (0, dk.b)(kk.packActive, kk.defaultOffForPacks) ? "the pack forces it" : kk.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${nk(kk.useWebGpu)} (${rk}); ${ak(Rk)}; webgpu fallback ${null!==jk&&void 0!==jk?jk:"unset"}`
      }(kk, (0, Qk.e)(), (0, Tk.getWebGpuFallbackReason)()))
    }

    function sk(kk) {
      Xk = kk, Jk(zk(kk))
    }
    async function uk(kk, Rk, rk, Yk) {
      const Qk = ++xk,
        wk = await async function(kk) {
          var Rk, rk, Yk, Qk, wk;
          const [{
            shaderPackPage: Tk,
            harnessShaderPackMode: ck
          }, {
            getShaderPackPolicy: yk
          }, {
            packRunsIn: Uk,
            pagePackRunsIn: Ak
          }] = await Promise.all([Promise.resolve().then((() => jk(5713))), jk.e(331).then((() => jk(55211))), jk.e(201).then((() => jk(55227)))]), Ck = await Tk.load();
          if ("none" === Ck.status) return null;
          const Ek = null !== (Rk = ck()) && void 0 !== Rk ? Rk : yk(kk),
            Gk = "active" === Ck.status ? Ak(Ck.pack, Ek) : Uk(Ck.variants, Ek);
          return {
            text: `${"active"===Ck.status?Fk(Ck.pack.name,void 0===Ck.pack.builtIn?"active":`active (built in: ${Ck.pack.builtIn})`,null!==(rk=null===(Yk=Ck.pack.variants)||void 0===Yk?void 0:Yk.length)&&void 0!==rk?rk:null):Fk(null,`blocked (${Ck.messageKey})`,null!==(Qk=null===(wk=Ck.variants)||void 0===wk?void 0:wk.length)&&void 0!==Qk?Qk:null)}; game policy ${Ek}, runs in it ${Gk?"yes":"no"}`,
            runs: Gk
          }
        }(kk);
      if (null === wk) return void(Zk.noPack() && Jk(`join ${Qk}: no shader pack on this page (further joins without one not logged)`));
      const Tk = Zk.join();
      if ("none" === Tk) return;
      if ("cap" === Tk) return void Jk(`join ${Qk}: further joins not logged`);
      const ck = function(kk) {
          switch (kk.status) {
            case "ok":
              return void 0 === kk.couldntRun ? "joined" : `joined without the pack: ${kk.couldntRun}`;
            case "ij":
              return "ij";
            case "failed":
              return `failed: ${kk.messageKey}`
          }
        }(Rk),
        yk = ("ok" === Rk.status ? Rk.couldntRun : "failed" === Rk.status ? Rk.messageKey : void 0) === Hk ? `; cause: ${Yk()}` : "";
      "outcome" !== Tk ? (Jk(`join ${Qk}: ${wk.text}`), wk.runs && (Jk(`join ${Qk}: needs WebGPU; ${rk()}`), Jk(`join ${Qk}: ${Kk(Nk())}`)), Jk(`join ${Qk}: ${ck}${yk}`)) : Jk(`join ${Qk}: ${ck}${yk}`)
    }

    function Pk(kk, Rk, jk) {
      var rk;
      const Yk = null !== (rk = null === Rk || void 0 === Rk ? void 0 : Rk.isRunning()) && void 0 !== rk && rk;
      return uk(kk, jk, (() => `Lite runtime ${null===Rk?"no":"yes, running "+(Yk?"yes":"no")}; ${ak((0,Qk.e)())}`), (() => function(kk, Rk, jk, rk) {
        if (null === kk) return "engine choice not seen";
        if (!kk.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Rk.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, dk.b)(kk.packActive, kk.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Rk.lossStopsPack) return (Rk.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${pk(jk,rk)}`
      }(tk, Nk(), "ios" === (0, Tk.getOperatingSystem)(), fk())))
    }

    function mk(kk, Rk, jk) {
      return uk(kk, null !== Rk ? {
        status: "failed",
        messageKey: Rk
      } : {
        status: "ok",
        couldntRun: null !== jk && void 0 !== jk ? jk : void 0
      }, (() => null === Xk ? "pick not seen" : zk(Xk)), (() => function(kk, Rk, jk, rk) {
        var Yk, Qk, wk, Tk;
        return null === kk ? "pick not seen" : "off_after_loss" === kk.reason ? `off after a loss, ${"pack"===kk.source?pk(jk,rk):`from ${null!==(Tk=kk.source)&&void 0!==Tk?Tk:"none"}`}` : "not_requested" === kk.reason ? `not requested, from ${null!==(wk=kk.source)&&void 0!==wk?wk:"none"} (setting ${Rk.setting?"on":"off"})` : `${null!==(Yk=kk.reason)&&void 0!==Yk?Yk:"none"}, from ${null!==(Qk=kk.source)&&void 0!==Qk?Qk:"none"}`
      }(Xk, Nk(), "ios" === (0, Tk.getOperatingSystem)(), fk())))
    }

    function hk(kk, Rk, jk) {
      const rk = Zk.loss();
      if ("none" === rk) return;
      if ("cap" === rk) return void Jk("further losses not logged");
      const Yk = Nk();
      Jk(function(kk, Rk, jk, rk) {
        return `loss (${kk}): ${Rk}${null===jk?"":` ${qk(jk,Sk)}`}; ${rk}`
      }(kk, Rk, jk, `stored ${vk((0,Lk.t)().now)}; holds ${Yk.lossHolds?"yes":"no"}, stops packs ${Yk.lossStopsPack?"yes":"no"}`))
    }
  },
  39008: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return kk && !Rk
    }
    jk.d(Rk, {
      b: () => rk
    })
  },
  41561: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      i: () => Yk
    });
    const rk = "renderer",
      Yk = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);