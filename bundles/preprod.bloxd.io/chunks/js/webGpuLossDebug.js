export const id = 96;
export const ids = [96];
export const modules = {
  42832: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      noteWasmJoin: () => zk,
      noteWasmPick: () => Lk,
      noteWebGpuLoss: () => hk,
      startWebGpuLossDebug: () => jk
    });
    var Xk = Ck(447),
      Sk = Ck(21),
      Tk = Ck(6450),
      wk = Ck(116),
      ik = Ck(129),
      Gk = Ck(1024),
      Vk = Ck(34),
      Yk = Ck(775),
      dk = Ck(795),
      uk = Ck(791),
      Kk = Ck(990),
      Qk = Ck(1004),
      Jk = Ck(1041),
      Pk = Ck(2417),
      xk = Ck(156),
      ck = Ck(1029);
    const Ak = 40,
      yk = 160;

    function Uk(kk, ek) {
      return `"${(kk.length>ek?`${kk.slice(0,ek)}...`:kk).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Rk(kk) {
      return kk ? "yes" : "no"
    }

    function lk(kk) {
      var ek, Ck;
      const Xk = kk.storedRenderer;
      return [`loss holds ${Rk(kk.lossHolds)}`, `stops packs ${Rk(kk.lossStopsPack)}`, `any loss ${Rk(kk.anyLoss)}`, `old intel ${Rk(kk.oldIntelDriver)}`, `few wasm memories ${Rk(kk.fewWasmMemories)}`, `default off for packs ${Rk(kk.defaultOffForPacks)}`, `default off reason ${null!==(ek=kk.defaultOffReason)&&void 0!==ek?ek:"none"}`, `setting ${kk.setting?"on":"off"} (stored ${null===kk.settingStored?"unset":kk.settingStored?"on":"off"})`, `renderer url ${null===kk.urlRenderer?"none":Uk(kk.urlRenderer,12)}, stored ${null===Xk||void 0===Xk?"none":Uk(String(Xk),12)}`, `old intel arm ${kk.oldIntelArm.arm} (seen ${Rk(kk.oldIntelArm.seen)}, check ${null!==(Ck=kk.oldIntelArm.check)&&void 0!==Ck?Ck:"none"})`].join(", ")
    }

    function pk(kk) {
      var ek, Ck, Xk;
      return `pick (wasm): backend ${null!==(ek=kk.backend)&&void 0!==ek?ek:"none"}, webgpu fallback ${null!==(Ck=kk.reason)&&void 0!==Ck?Ck:"none"}, from ${null!==(Xk=kk.source)&&void 0!==Xk?Xk:"none"}, storage pull breaks ${Rk(kk.storagePullBreaks)}; packs run ${Rk("webgpu"===kk.backend&&"compatibility_mode"!==kk.reason)}, else ${kk.noWebGpu}`
    }

    function nk(kk, ek, Ck) {
      return `pack ${null===kk?"(name not read)":Uk(kk,Ak)} ${ek}${null===Ck?"":`, ${Ck} variants`}`
    }
    const fk = "shaderPack:failedWebGpuOff",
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
    let ak = null,
      qk = 0;

    function bk(kk) {
      (0, Pk.i)("webgpuloss", kk)
    }

    function rk() {
      return {
        lossHolds: (0, Qk.u)(),
        lossStopsPack: (0, Qk.C)(),
        anyLoss: (0, Qk.e)(),
        oldIntelDriver: !0 === Vk.f.getItem(Yk.N),
        oldIntelArm: {
          seen: (0, uk.w)(),
          arm: dk.c.old_intel_webgpu_v1,
          check: (0, uk.q)()
        },
        fewWasmMemories: (0, Kk.c)(),
        defaultOffForPacks: Sk.b.isWebGpuDefaultOff(),
        defaultOffReason: Sk.b.webGpuDefaultOffReason(),
        settingStored: Vk.f.getItem(Xk.Qc),
        setting: Sk.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: ik.currentUrl.getSearchParam(Gk.d),
        storedRenderer: Vk.f.getItem(Gk.g)
      }
    }

    function Mk(kk) {
      return function(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === kk || void 0 === kk) return "none";
        if ("object" !== typeof kk) return `unreadable (${typeof kk})`;
        const Sk = kk,
          Tk = "number" === typeof Sk.at ? Sk.at : null,
          wk = ["browser " + (ek ? "this one" : "another"), null === Tk ? "no time" : `set ${((Ck-Tk)/xk.g).toFixed(1)} h ago`, `losses ${"number"===typeof Sk.losses?Sk.losses:"unset (1)"}${null!==Tk&&Ck-Tk<xk.f?", the last within a day":""}`, `first page ${"hidden"===Sk.firstPage||"visible"===Sk.firstPage?Sk.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Sk.holdStep?Sk.holdStep:"unset (1)"}${Xk?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Sk.reason || void 0 !== Sk.message) {
          const kk = "string" === typeof Sk.reason ? Uk(Sk.reason, ck.c) : "no reason";
          wk.push(`cause ${kk} ${!0===Sk.causeSent?"reported":"unreported"}`)
        }
        return wk.join(", ")
      }(kk, function(kk) {
        try {
          return "object" === typeof kk && null !== kk && kk.browser === (0, Qk.d)()
        } catch {
          return !1
        }
      }(kk), Date.now(), "ios" === (0, wk.getOperatingSystem)())
    }

    function jk() {
      const {
        atLoad: kk,
        now: ek,
        unreported: Ck
      } = (0, Qk.m)(), Xk = JSON.stringify(kk) === JSON.stringify(ek) ? "od" : `now ${Mk(ek)}`;
      bk(`load (wasm, os ${(0,wk.getOperatingSystem)()}): stored loss ${Mk(kk)}; ${Xk}; cause kept apart ${function(kk,ek){if(null===kk||void 0===kk)return"none";const{reason:Ck,at:Xk}="object"===typeof kk?kk:{},Sk="number"===typeof Xk?`
        set $ {
          ((ek - Xk) / xk.g).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Ck ? Uk(Ck, ck.c) : "no reason"
        }, $ {
          Sk
        }
        `}((0,Jk.h)(),Date.now())}; unreported ${function(kk,ek){if(null===kk||void 0===kk||"object"!==typeof kk)return"none";const Ck=kk;return ek.map((kk=>`${kk} ${"number"===typeof Ck[kk]?Ck[kk]:0}`)).join(", ")}(Ck,Qk.c)}; webgpu_loss_page ${Qk.y}`), bk(`load: ${lk(rk())}; pack expected ${(0,Tk.h)(wk.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Lk(kk) {
      ak = kk, bk(pk(kk))
    }
    async function zk(kk, ek, Xk) {
      const Sk = ++qk,
        Tk = await async function(kk) {
          var ek, Xk, Sk, Tk, wk;
          const [{
            shaderPackPage: ik,
            harnessShaderPackMode: Gk
          }, {
            getShaderPackPolicy: Vk
          }, {
            packRunsIn: Yk,
            pagePackRunsIn: dk
          }] = await Promise.all([Ck.e(166).then((() => Ck(42894))), Ck.e(329).then((() => Ck(54951))), Ck.e(208).then((() => Ck(55265)))]), uk = await ik.load();
          if ("none" === uk.status) return null;
          const Kk = null !== (ek = Gk()) && void 0 !== ek ? ek : Vk(kk),
            Qk = "active" === uk.status ? dk(uk.pack, Kk) : Yk(uk.variants, Kk);
          return {
            text: `${"active"===uk.status?nk(uk.pack.name,void 0===uk.pack.builtIn?"active":`active (built in: ${uk.pack.builtIn})`,null!==(Xk=null===(Sk=uk.pack.variants)||void 0===Sk?void 0:Sk.length)&&void 0!==Xk?Xk:null):nk(null,`blocked (${uk.messageKey})`,null!==(Tk=null===(wk=uk.variants)||void 0===wk?void 0:wk.length)&&void 0!==Tk?Tk:null)}; game policy ${Kk}, runs in it ${Qk?"yes":"no"}`,
            runs: Qk
          }
        }(kk);
      if (null === Tk) return void(Zk.noPack() && bk(`join ${Sk}: no shader pack on this page (further joins without one not logged)`));
      const ik = Zk.join();
      if ("none" === ik) return;
      if ("cap" === ik) return void bk(`join ${Sk}: further joins not logged`);
      const Gk = function(kk, ek) {
          return null !== kk ? `failed: ${kk}` : null === ek ? "joined" : `joined without the pack: ${ek}`
        }(ek, Xk),
        Vk = (null !== ek && void 0 !== ek ? ek : Xk) === fk ? `; cause: ${function(kk,ek,Ck,Xk){var Sk,Tk,wk,ik;return null===kk?"pick not seen":"off_after_loss"===kk.reason?`off after a loss, ${"pack"===kk.source?function(kk,ek){return kk?`stopping packs: iOS, ${null!==ek&&void 0!==ek?ek:1} losses in a row within a day`:"stopping packs"}(Ck,Xk):`from ${null!==(ik=kk.source)&&void 0!==ik?ik:"none"}`
    }
    `:"not_requested"===kk.reason?`
    not requested, from $ {
      null !== (wk = kk.source) && void 0 !== wk ? wk : "none"
    }(setting $ {
      ek.setting ? "on" : "off"
    })`:`
    $ {
      null !== (Sk = kk.reason) && void 0 !== Sk ? Sk : "none"
    }, from $ {
      null !== (Tk = kk.source) && void 0 !== Tk ? Tk : "none"
    }
    `}(ak,rk(),"ios"===(0,wk.getOperatingSystem)(),function(){const kk=(0,Qk.m)().now;return"number"===typeof(null===kk||void 0===kk?void 0:kk.losses)?kk.losses:null}())}`: "";
    "outcome" !== ik ? (bk(`join ${Sk}: ${Tk.text}`), Tk.runs && (bk(`join ${Sk}: needs WebGPU; ${null===ak?"pick not seen":pk(ak)}`), bk(`join ${Sk}: ${lk(rk())}`)), bk(`join ${Sk}: ${Gk}${Vk}`)) : bk(`join ${Sk}: ${Gk}${Vk}`)
  }

  function hk(kk, ek) {
    const Ck = Zk.loss();
    if ("none" === Ck) return;
    if ("cap" === Ck) return void bk("further losses not logged");
    const Xk = rk();
    bk(function(kk, ek, Ck) {
      return `loss (wasm): ${kk}${null===ek?"":` ${Uk(ek,yk)}`}; ${Ck}`
    }(kk, ek, `stored ${Mk((0,Qk.m)().now)}; holds ${Xk.lossHolds?"yes":"no"}, stops packs ${Xk.lossStopsPack?"yes":"no"}`))
  }
}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);