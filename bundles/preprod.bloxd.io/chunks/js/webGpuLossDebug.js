export const id = 90;
export const ids = [90];
export const modules = {
  40399: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      noteJsEngine: () => Zt,
      noteJsJoin: () => wt,
      noteWasmJoin: () => xt,
      noteWasmPick: () => yt,
      noteWebGpuLoss: () => Ht,
      startWebGpuLossDebug: () => vt
    });
    var Lt = ht(424),
      Rt = ht(22),
      At = ht(5178),
      bt = ht(5213),
      Ut = ht(1026),
      Gt = ht(97),
      et = ht(111),
      kt = ht(5181),
      mt = ht(39),
      Tt = ht(766),
      Ot = ht(969),
      rt = ht(983),
      ft = ht(1007),
      Kt = ht(2792),
      it = ht(432),
      qt = ht(991),
      ot = ht(37339);
    const It = 40,
      Qt = 160;

    function Yt(tt, pt) {
      return `"${(tt.length>pt?`${tt.slice(0,pt)}...`:tt).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Bt(tt) {
      return tt ? "yes" : "no"
    }

    function Dt(tt) {
      var pt;
      const ht = tt.storedRenderer;
      return [`loss holds ${Bt(tt.lossHolds)}`, `stops packs ${Bt(tt.lossStopsPack)}`, `any loss ${Bt(tt.anyLoss)}`, `old intel ${Bt(tt.oldIntelDriver)}`, `few wasm memories ${Bt(tt.fewWasmMemories)}`, `default off for packs ${Bt(tt.defaultOffForPacks)}`, `default off reason ${null!==(pt=tt.defaultOffReason)&&void 0!==pt?pt:"none"}`, `setting ${tt.setting?"on":"off"} (stored ${null===tt.settingStored?"unset":tt.settingStored?"on":"off"})`, `renderer url ${null===tt.urlRenderer?"none":Yt(tt.urlRenderer,12)}, stored ${null===ht||void 0===ht?"none":Yt(String(ht),12)}`].join(", ")
    }

    function Mt(tt) {
      if (null === tt) return "no renderer settled";
      const {
        requested: pt,
        choice: ht,
        source: Lt,
        fallbackReason: Rt
      } = tt;
      return `renderer requested ${pt}, runs ${ht}, from ${Lt}${null===Rt?"":`, fell back: ${Yt(Rt,80)}`}`
    }

    function Ct(tt, pt) {
      return tt ? `stopping packs: iOS, ${null!==pt&&void 0!==pt?pt:1} losses in a row within a day` : "stopping packs"
    }

    function jt(tt) {
      var pt, ht, Lt;
      return `pick (wasm): backend ${null!==(pt=tt.backend)&&void 0!==pt?pt:"none"}, webgpu fallback ${null!==(ht=tt.reason)&&void 0!==ht?ht:"none"}, from ${null!==(Lt=tt.source)&&void 0!==Lt?Lt:"none"}, storage pull breaks ${Bt(tt.storagePullBreaks)}; packs run ${Bt("webgpu"===tt.backend)}, else ${tt.noWebGpu}`
    }

    function lt(tt, pt, ht) {
      return `pack ${null===tt?"(name not read)":Yt(tt,It)} ${pt}${null===ht?"":`, ${ht} variants`}`
    }
    const Xt = "shaderPack:failedWebGpuOff",
      st = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const tt = !this.noPackSaid;
          return this.noPackSaid = !0, tt
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let dt = null,
      Wt = null,
      ut = 0;

    function Pt(tt) {
      (0, Kt.j)("webgpuloss", tt)
    }

    function gt() {
      return {
        lossHolds: (0, rt.v)(),
        lossStopsPack: (0, rt.C)(),
        anyLoss: (0, rt.k)(),
        oldIntelDriver: !0 === mt.g.getItem(Tt._),
        fewWasmMemories: (0, Ot.e)(),
        defaultOffForPacks: Rt.b.isWebGpuDefaultOff(),
        defaultOffReason: Rt.b.webGpuDefaultOffReason(),
        settingStored: mt.g.getItem(Lt.qc),
        setting: Rt.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: et.currentUrl.getSearchParam(kt.b),
        storedRenderer: mt.g.getItem(kt.f)
      }
    }

    function Ft(tt) {
      return function(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === tt || void 0 === tt) return "none";
        if ("object" !== typeof tt) return `unreadable (${typeof tt})`;
        const Rt = tt,
          At = "number" === typeof Rt.at ? Rt.at : null,
          bt = ["browser " + (pt ? "this one" : "another"), null === At ? "no time" : `set ${((ht-At)/it.i).toFixed(1)} h ago`, `losses ${"number"===typeof Rt.losses?Rt.losses:"unset (1)"}${null!==At&&ht-At<it.g?", the last within a day":""}`, `first page ${"hidden"===Rt.firstPage||"visible"===Rt.firstPage?Rt.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Rt.holdStep?Rt.holdStep:"unset (1)"}${Lt?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Rt.reason || void 0 !== Rt.message) {
          const tt = "string" === typeof Rt.reason ? Yt(Rt.reason, qt.c) : "no reason";
          bt.push(`cause ${tt} ${!0===Rt.causeSent?"reported":"unreported"}`)
        }
        return bt.join(", ")
      }(tt, function(tt) {
        try {
          return "object" === typeof tt && null !== tt && tt.browser === (0, rt.g)()
        } catch {
          return !1
        }
      }(tt), Date.now(), "ios" === (0, Gt.getOperatingSystem)())
    }

    function nt() {
      const tt = (0, rt.o)().now;
      return "number" === typeof(null === tt || void 0 === tt ? void 0 : tt.losses) ? tt.losses : null
    }

    function vt() {
      const {
        atLoad: tt,
        now: pt,
        unreported: ht
      } = (0, rt.o)(), Lt = JSON.stringify(tt) === JSON.stringify(pt) ? "km" : `now ${Ft(pt)}`;
      Pt(`load (${Ut.A?"wasm":"js"}, os ${(0,Gt.getOperatingSystem)()}): stored loss ${Ft(tt)}; ${Lt}; cause kept apart ${function(tt,pt){if(null===tt||void 0===tt)return"none";const{reason:ht,at:Lt}="object"===typeof tt?tt:{},Rt="number"===typeof Lt?`
        set $ {
          ((pt - Lt) / it.i).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof ht ? Yt(ht, qt.c) : "no reason"
        }, $ {
          Rt
        }
        `}((0,ft.d)(),Date.now())}; unreported ${function(tt,pt){if(null===tt||void 0===tt||"object"!==typeof tt)return"none";const ht=tt;return pt.map((tt=>`${tt} ${"number"===typeof ht[tt]?ht[tt]:0}`)).join(", ")}(ht,rt.f)}; webgpu_loss_page ${rt.x}`), Pt(`load: ${Dt(gt())}; pack expected ${(0,bt.g)(Gt.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Zt(tt) {
      dt = tt, Pt(function(tt, pt, ht) {
        const Lt = tt.setting ? "the setting is on" : (0, ot.c)(tt.packActive, tt.defaultOffForPacks) ? "the pack forces it" : tt.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Bt(tt.useWebGpu)} (${Lt}); ${Mt(pt)}; webgpu fallback ${null!==ht&&void 0!==ht?ht:"unset"}`
      }(tt, (0, At.i)(), (0, Gt.getWebGpuFallbackReason)()))
    }

    function yt(tt) {
      Wt = tt, Pt(jt(tt))
    }
    async function Nt(tt, pt, Lt, Rt) {
      const At = ++ut,
        bt = await async function(tt) {
          var pt, Lt;
          const [{
            shaderPackPage: Rt,
            harnessShaderPackMode: At
          }, {
            getShaderPackPolicy: bt
          }, {
            packRunsIn: Ut
          }] = await Promise.all([Promise.resolve().then((() => ht(5186))), ht.e(122).then((() => ht(55343))), ht.e(166).then((() => ht(57261)))]), Gt = await Rt.load();
          if ("none" === Gt.status) return null;
          const et = null !== (pt = At()) && void 0 !== pt ? pt : bt(tt),
            kt = "active" === Gt.status ? Gt.pack.variants : Gt.variants,
            mt = Ut(kt, et);
          return {
            text: `${"active"===Gt.status?lt(Gt.pack.name,"active",kt.length):lt(null,`blocked (${Gt.messageKey})`,null!==(Lt=null===kt||void 0===kt?void 0:kt.length)&&void 0!==Lt?Lt:null)}; game policy ${et}, runs in it ${mt?"yes":"no"}`,
            runs: mt
          }
        }(tt);
      if (null === bt) return void(st.noPack() && Pt(`join ${At}: no shader pack on this page (further joins without one not logged)`));
      const Ut = st.join();
      if ("none" === Ut) return;
      if ("cap" === Ut) return void Pt(`join ${At}: further joins not logged`);
      const Gt = function(tt) {
          switch (tt.status) {
            case "ok":
              return void 0 === tt.couldntRun ? "joined" : `joined without the pack: ${tt.couldntRun}`;
            case "pA":
              return "pA";
            case "failed":
              return `failed: ${tt.messageKey}`
          }
        }(pt),
        et = ("ok" === pt.status ? pt.couldntRun : "failed" === pt.status ? pt.messageKey : void 0) === Xt ? `; cause: ${Rt()}` : "";
      "outcome" !== Ut ? (Pt(`join ${At}: ${bt.text}`), bt.runs && (Pt(`join ${At}: needs WebGPU; ${Lt()}`), Pt(`join ${At}: ${Dt(gt())}`)), Pt(`join ${At}: ${Gt}${et}`)) : Pt(`join ${At}: ${Gt}${et}`)
    }

    function wt(tt, pt, ht) {
      var Lt;
      const Rt = null !== (Lt = null === pt || void 0 === pt ? void 0 : pt.isRunning()) && void 0 !== Lt && Lt;
      return Nt(tt, ht, (() => `Lite runtime ${null===pt?"no":"yes, running "+(Rt?"yes":"no")}; ${Mt((0,At.i)())}`), (() => function(tt, pt, ht, Lt) {
        if (null === tt) return "engine choice not seen";
        if (!tt.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (pt.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, ot.c)(tt.packActive, tt.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!pt.lossStopsPack) return (pt.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Ct(ht,Lt)}`
      }(dt, gt(), "ios" === (0, Gt.getOperatingSystem)(), nt())))
    }

    function xt(tt, pt, ht) {
      return Nt(tt, null !== pt ? {
        status: "failed",
        messageKey: pt
      } : {
        status: "ok",
        couldntRun: null !== ht && void 0 !== ht ? ht : void 0
      }, (() => null === Wt ? "pick not seen" : jt(Wt)), (() => function(tt, pt, ht, Lt) {
        var Rt, At, bt, Ut;
        return null === tt ? "pick not seen" : "off_after_loss" === tt.reason ? `off after a loss, ${"pack"===tt.source?Ct(ht,Lt):`from ${null!==(Ut=tt.source)&&void 0!==Ut?Ut:"none"}`}` : "not_requested" === tt.reason ? `not requested, from ${null!==(bt=tt.source)&&void 0!==bt?bt:"none"} (setting ${pt.setting?"on":"off"})` : `${null!==(Rt=tt.reason)&&void 0!==Rt?Rt:"none"}, from ${null!==(At=tt.source)&&void 0!==At?At:"none"}`
      }(Wt, gt(), "ios" === (0, Gt.getOperatingSystem)(), nt())))
    }

    function Ht(tt, pt, ht) {
      const Lt = st.loss();
      if ("none" === Lt) return;
      if ("cap" === Lt) return void Pt("further losses not logged");
      const Rt = gt();
      Pt(function(tt, pt, ht, Lt) {
        return `loss (${tt}): ${pt}${null===ht?"":` ${Yt(ht,Qt)}`}; ${Lt}`
      }(tt, pt, ht, `stored ${Ft((0,rt.o)().now)}; holds ${Rt.lossHolds?"yes":"no"}, stops packs ${Rt.lossStopsPack?"yes":"no"}`))
    }
  },
  37339: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return tt && !pt
    }
    ht.d(pt, {
      c: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);