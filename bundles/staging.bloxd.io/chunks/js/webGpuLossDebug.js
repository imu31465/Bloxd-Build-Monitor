export const id = 85;
export const ids = [85];
export const modules = {
  38667: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      noteJsEngine: () => Or,
      noteJsJoin: () => Ir,
      noteWasmJoin: () => Xr,
      noteWasmPick: () => Ar,
      noteWebGpuLoss: () => Mr,
      startWebGpuLossDebug: () => or
    });
    var pr = tr(375),
      sr = tr(26),
      Kr = tr(4148),
      Cr = tr(4176),
      br = tr(693),
      kr = tr(107),
      Sr = tr(120),
      Rr = tr(4153),
      Nr = tr(50),
      yr = tr(129),
      qr = tr(346),
      Br = tr(359),
      ar = tr(682),
      er = tr(4217),
      Zr = tr(388),
      vr = tr(384),
      wr = tr(35851);
    const xr = 40,
      jr = 160;

    function gr(rr, Lr) {
      return `"${(rr.length>Lr?`${rr.slice(0,Lr)}...`:rr).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function cr(rr) {
      return rr ? "yes" : "no"
    }

    function lr(rr) {
      var Lr;
      const tr = rr.storedRenderer;
      return [`loss holds ${cr(rr.lossHolds)}`, `stops packs ${cr(rr.lossStopsPack)}`, `any loss ${cr(rr.anyLoss)}`, `old intel ${cr(rr.oldIntelDriver)}`, `few wasm memories ${cr(rr.fewWasmMemories)}`, `default off for packs ${cr(rr.defaultOffForPacks)}`, `default off reason ${null!==(Lr=rr.defaultOffReason)&&void 0!==Lr?Lr:"none"}`, `setting ${rr.setting?"on":"off"} (stored ${null===rr.settingStored?"unset":rr.settingStored?"on":"off"})`, `renderer url ${null===rr.urlRenderer?"none":gr(rr.urlRenderer,12)}, stored ${null===tr||void 0===tr?"none":gr(String(tr),12)}`].join(", ")
    }

    function fr(rr) {
      if (null === rr) return "no renderer settled";
      const {
        requested: Lr,
        choice: tr,
        source: pr,
        fallbackReason: sr
      } = rr;
      return `renderer requested ${Lr}, runs ${tr}, from ${pr}${null===sr?"":`, fell back: ${gr(sr,80)}`}`
    }

    function ur(rr, Lr) {
      return rr ? `stopping packs: iOS, ${null!==Lr&&void 0!==Lr?Lr:1} losses in a row within a day` : "stopping packs"
    }

    function Hr(rr) {
      var Lr, tr, pr;
      return `pick (wasm): backend ${null!==(Lr=rr.backend)&&void 0!==Lr?Lr:"none"}, webgpu fallback ${null!==(tr=rr.reason)&&void 0!==tr?tr:"none"}, from ${null!==(pr=rr.source)&&void 0!==pr?pr:"none"}, storage pull breaks ${cr(rr.storagePullBreaks)}; packs run ${cr("webgpu"===rr.backend)}, else ${rr.noWebGpu}`
    }

    function Er(rr, Lr, tr) {
      return `pack ${null===rr?"(name not read)":gr(rr,xr)} ${Lr}${null===tr?"":`, ${tr} variants`}`
    }
    const Yr = "shaderPack:failedWebGpuOff",
      Fr = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const rr = !this.noPackSaid;
          return this.noPackSaid = !0, rr
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let ir = null,
      nr = null,
      Dr = 0;

    function Tr(rr) {
      (0, er.o)("webgpuloss", rr)
    }

    function Jr() {
      return {
        lossHolds: (0, Br.z)(),
        lossStopsPack: (0, Br.D)(),
        anyLoss: (0, Br.m)(),
        oldIntelDriver: !0 === Nr.h.getItem(yr.Z),
        fewWasmMemories: (0, qr.e)(),
        defaultOffForPacks: sr.d.isWebGpuDefaultOff(),
        defaultOffReason: sr.d.webGpuDefaultOffReason(),
        settingStored: Nr.h.getItem(pr.cc),
        setting: sr.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Sr.currentUrl.getSearchParam(Rr.e),
        storedRenderer: Nr.h.getItem(Rr.f)
      }
    }

    function Wr(rr) {
      return function(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === rr || void 0 === rr) return "none";
        if ("object" !== typeof rr) return `unreadable (${typeof rr})`;
        const sr = rr,
          Kr = "number" === typeof sr.at ? sr.at : null,
          Cr = ["browser " + (Lr ? "this one" : "another"), null === Kr ? "no time" : `set ${((tr-Kr)/Zr.m).toFixed(1)} h ago`, `losses ${"number"===typeof sr.losses?sr.losses:"unset (1)"}${null!==Kr&&tr-Kr<Zr.l?", the last within a day":""}`, `first page ${"hidden"===sr.firstPage||"visible"===sr.firstPage?sr.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof sr.holdStep?sr.holdStep:"unset (1)"}${pr?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== sr.reason || void 0 !== sr.message) {
          const rr = "string" === typeof sr.reason ? gr(sr.reason, vr.e) : "no reason";
          Cr.push(`cause ${rr} ${!0===sr.causeSent?"reported":"unreported"}`)
        }
        return Cr.join(", ")
      }(rr, function(rr) {
        try {
          return "object" === typeof rr && null !== rr && rr.browser === (0, Br.j)()
        } catch {
          return !1
        }
      }(rr), Date.now(), "ios" === (0, kr.getOperatingSystem)())
    }

    function Pr() {
      const rr = (0, Br.r)().now;
      return "number" === typeof(null === rr || void 0 === rr ? void 0 : rr.losses) ? rr.losses : null
    }

    function or() {
      const {
        atLoad: rr,
        now: Lr,
        unreported: tr
      } = (0, Br.r)(), pr = JSON.stringify(rr) === JSON.stringify(Lr) ? "eN" : `now ${Wr(Lr)}`;
      Tr(`load (${br.E?"wasm":"js"}, os ${(0,kr.getOperatingSystem)()}): stored loss ${Wr(rr)}; ${pr}; cause kept apart ${function(rr,Lr){if(null===rr||void 0===rr)return"none";const{reason:tr,at:pr}="object"===typeof rr?rr:{},sr="number"===typeof pr?`
        set $ {
          ((Lr - pr) / Zr.m).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof tr ? gr(tr, vr.e) : "no reason"
        }, $ {
          sr
        }
        `}((0,ar.g)(),Date.now())}; unreported ${function(rr,Lr){if(null===rr||void 0===rr||"object"!==typeof rr)return"none";const tr=rr;return Lr.map((rr=>`${rr} ${"number"===typeof tr[rr]?tr[rr]:0}`)).join(", ")}(tr,Br.g)}; webgpu_loss_page ${Br.A}`), Tr(`load: ${lr(Jr())}; pack expected ${(0,Cr.e)(kr.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Or(rr) {
      ir = rr, Tr(function(rr, Lr, tr) {
        const pr = rr.setting ? "the setting is on" : (0, wr.d)(rr.packActive, rr.defaultOffForPacks) ? "the pack forces it" : rr.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${cr(rr.useWebGpu)} (${pr}); ${fr(Lr)}; webgpu fallback ${null!==tr&&void 0!==tr?tr:"unset"}`
      }(rr, (0, Kr.h)(), (0, kr.getWebGpuFallbackReason)()))
    }

    function Ar(rr) {
      nr = rr, Tr(Hr(rr))
    }
    async function dr(rr, Lr, pr, sr) {
      const Kr = ++Dr,
        Cr = await async function(rr) {
          var Lr, pr;
          const [{
            shaderPackPage: sr,
            harnessShaderPackMode: Kr
          }, {
            getShaderPackPolicy: Cr
          }, {
            packRunsIn: br
          }] = await Promise.all([Promise.resolve().then((() => tr(4158))), tr.e(114).then((() => tr(52908))), tr.e(161).then((() => tr(54570)))]), kr = await sr.load();
          if ("none" === kr.status) return null;
          const Sr = null !== (Lr = Kr()) && void 0 !== Lr ? Lr : Cr(rr),
            Rr = "active" === kr.status ? kr.pack.variants : kr.variants,
            Nr = br(Rr, Sr);
          return {
            text: `${"active"===kr.status?Er(kr.pack.name,"active",Rr.length):Er(null,`blocked (${kr.messageKey})`,null!==(pr=null===Rr||void 0===Rr?void 0:Rr.length)&&void 0!==pr?pr:null)}; game policy ${Sr}, runs in it ${Nr?"yes":"no"}`,
            runs: Nr
          }
        }(rr);
      if (null === Cr) return void(Fr.noPack() && Tr(`join ${Kr}: no shader pack on this page (further joins without one not logged)`));
      const br = Fr.join();
      if ("none" === br) return;
      if ("cap" === br) return void Tr(`join ${Kr}: further joins not logged`);
      const kr = function(rr) {
          switch (rr.status) {
            case "ok":
              return void 0 === rr.couldntRun ? "joined" : `joined without the pack: ${rr.couldntRun}`;
            case "Dr":
              return "Dr";
            case "failed":
              return `failed: ${rr.messageKey}`
          }
        }(Lr),
        Sr = ("ok" === Lr.status ? Lr.couldntRun : "failed" === Lr.status ? Lr.messageKey : void 0) === Yr ? `; cause: ${sr()}` : "";
      "outcome" !== br ? (Tr(`join ${Kr}: ${Cr.text}`), Cr.runs && (Tr(`join ${Kr}: needs WebGPU; ${pr()}`), Tr(`join ${Kr}: ${lr(Jr())}`)), Tr(`join ${Kr}: ${kr}${Sr}`)) : Tr(`join ${Kr}: ${kr}${Sr}`)
    }

    function Ir(rr, Lr, tr) {
      var pr;
      const sr = null !== (pr = null === Lr || void 0 === Lr ? void 0 : Lr.isRunning()) && void 0 !== pr && pr;
      return dr(rr, tr, (() => `Lite runtime ${null===Lr?"no":"yes, running "+(sr?"yes":"no")}; ${fr((0,Kr.h)())}`), (() => function(rr, Lr, tr, pr) {
        if (null === rr) return "engine choice not seen";
        if (!rr.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Lr.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, wr.d)(rr.packActive, rr.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Lr.lossStopsPack) return (Lr.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${ur(tr,pr)}`
      }(ir, Jr(), "ios" === (0, kr.getOperatingSystem)(), Pr())))
    }

    function Xr(rr, Lr, tr) {
      return dr(rr, null !== Lr ? {
        status: "failed",
        messageKey: Lr
      } : {
        status: "ok",
        couldntRun: null !== tr && void 0 !== tr ? tr : void 0
      }, (() => null === nr ? "pick not seen" : Hr(nr)), (() => function(rr, Lr, tr, pr) {
        var sr, Kr, Cr, br;
        return null === rr ? "pick not seen" : "off_after_loss" === rr.reason ? `off after a loss, ${"pack"===rr.source?ur(tr,pr):`from ${null!==(br=rr.source)&&void 0!==br?br:"none"}`}` : "not_requested" === rr.reason ? `not requested, from ${null!==(Cr=rr.source)&&void 0!==Cr?Cr:"none"} (setting ${Lr.setting?"on":"off"})` : `${null!==(sr=rr.reason)&&void 0!==sr?sr:"none"}, from ${null!==(Kr=rr.source)&&void 0!==Kr?Kr:"none"}`
      }(nr, Jr(), "ios" === (0, kr.getOperatingSystem)(), Pr())))
    }

    function Mr(rr, Lr, tr) {
      const pr = Fr.loss();
      if ("none" === pr) return;
      if ("cap" === pr) return void Tr("further losses not logged");
      const sr = Jr();
      Tr(function(rr, Lr, tr, pr) {
        return `loss (${rr}): ${Lr}${null===tr?"":` ${gr(tr,jr)}`}; ${pr}`
      }(rr, Lr, tr, `stored ${Wr((0,Br.r)().now)}; holds ${sr.lossHolds?"yes":"no"}, stops packs ${sr.lossStopsPack?"yes":"no"}`))
    }
  },
  35851: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return rr && !Lr
    }
    tr.d(Lr, {
      d: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);