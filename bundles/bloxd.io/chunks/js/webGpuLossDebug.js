export const id = 81;
export const ids = [81];
export const modules = {
  37910: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      noteJsEngine: () => Pt,
      noteJsJoin: () => Xt,
      noteWasmJoin: () => Et,
      noteWasmPick: () => ut,
      noteWebGpuLoss: () => Ft,
      startWebGpuLossDebug: () => Zt
    });
    var dt = bt(331),
      qt = bt(16),
      Kt = bt(3911),
      Wt = bt(4710),
      Dt = bt(670),
      Qt = bt(75),
      Ct = bt(87),
      Jt = bt(3919),
      Vt = bt(27),
      pt = bt(100),
      It = bt(307),
      Tt = bt(319),
      nt = bt(662),
      ot = bt(3942),
      rt = bt(348),
      it = bt(345),
      Rt = bt(35372);
    const zt = 40,
      lt = 160;

    function Bt(tt, jt) {
      return `"${(tt.length>jt?`${tt.slice(0,jt)}...`:tt).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Yt(tt) {
      return tt ? "yes" : "no"
    }

    function Nt(tt) {
      var jt;
      const bt = tt.storedRenderer;
      return [`loss holds ${Yt(tt.lossHolds)}`, `stops packs ${Yt(tt.lossStopsPack)}`, `any loss ${Yt(tt.anyLoss)}`, `old intel ${Yt(tt.oldIntelDriver)}`, `few wasm memories ${Yt(tt.fewWasmMemories)}`, `default off for packs ${Yt(tt.defaultOffForPacks)}`, `default off reason ${null!==(jt=tt.defaultOffReason)&&void 0!==jt?jt:"none"}`, `setting ${tt.setting?"on":"off"} (stored ${null===tt.settingStored?"unset":tt.settingStored?"on":"off"})`, `renderer url ${null===tt.urlRenderer?"none":Bt(tt.urlRenderer,12)}, stored ${null===bt||void 0===bt?"none":Bt(String(bt),12)}`].join(", ")
    }

    function vt(tt) {
      if (null === tt) return "no renderer settled";
      const {
        requested: jt,
        choice: bt,
        source: dt,
        fallbackReason: qt
      } = tt;
      return `renderer requested ${jt}, runs ${bt}, from ${dt}${null===qt?"":`, fell back: ${Bt(qt,80)}`}`
    }

    function Ot(tt, jt) {
      return tt ? `stopping packs: iOS, ${null!==jt&&void 0!==jt?jt:1} losses in a row within a day` : "stopping packs"
    }

    function St(tt) {
      var jt, bt, dt;
      return `pick (wasm): backend ${null!==(jt=tt.backend)&&void 0!==jt?jt:"none"}, webgpu fallback ${null!==(bt=tt.reason)&&void 0!==bt?bt:"none"}, from ${null!==(dt=tt.source)&&void 0!==dt?dt:"none"}, storage pull breaks ${Yt(tt.storagePullBreaks)}; packs run ${Yt("webgpu"===tt.backend)}, else ${tt.noWebGpu}`
    }

    function Mt(tt, jt, bt) {
      return `pack ${null===tt?"(name not read)":Bt(tt,zt)} ${jt}${null===bt?"":`, ${bt} variants`}`
    }
    const Ht = "shaderPack:failedWebGpuOff",
      ct = new class {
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
    let st = null,
      mt = null,
      et = 0;

    function Ut(tt) {
      (0, ot.k)("webgpuloss", tt)
    }

    function Gt() {
      return {
        lossHolds: (0, Tt.F)(),
        lossStopsPack: (0, Tt.L)(),
        anyLoss: (0, Tt.o)(),
        oldIntelDriver: !0 === Vt.f.getItem(pt.N),
        fewWasmMemories: (0, It.f)(),
        defaultOffForPacks: qt.e.isWebGpuDefaultOff(),
        defaultOffReason: qt.e.webGpuDefaultOffReason(),
        settingStored: Vt.f.getItem(dt.rc),
        setting: qt.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Ct.currentUrl.getSearchParam(Jt.e),
        storedRenderer: Vt.f.getItem(Jt.i)
      }
    }

    function xt(tt) {
      return function(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === tt || void 0 === tt) return "none";
        if ("object" !== typeof tt) return `unreadable (${typeof tt})`;
        const qt = tt,
          Kt = "number" === typeof qt.at ? qt.at : null,
          Wt = ["browser " + (jt ? "this one" : "another"), null === Kt ? "no time" : `set ${((bt-Kt)/rt.n).toFixed(1)} h ago`, `losses ${"number"===typeof qt.losses?qt.losses:"unset (1)"}${null!==Kt&&bt-Kt<rt.j?", the last within a day":""}`, `first page ${"hidden"===qt.firstPage||"visible"===qt.firstPage?qt.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof qt.holdStep?qt.holdStep:"unset (1)"}${dt?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== qt.reason || void 0 !== qt.message) {
          const tt = "string" === typeof qt.reason ? Bt(qt.reason, it.c) : "no reason";
          Wt.push(`cause ${tt} ${!0===qt.causeSent?"reported":"unreported"}`)
        }
        return Wt.join(", ")
      }(tt, function(tt) {
        try {
          return "object" === typeof tt && null !== tt && tt.browser === (0, Tt.k)()
        } catch {
          return !1
        }
      }(tt), Date.now(), "ios" === (0, Qt.getOperatingSystem)())
    }

    function ht() {
      const tt = (0, Tt.v)().now;
      return "number" === typeof(null === tt || void 0 === tt ? void 0 : tt.losses) ? tt.losses : null
    }

    function Zt() {
      const {
        atLoad: tt,
        now: jt,
        unreported: bt
      } = (0, Tt.v)(), dt = JSON.stringify(tt) === JSON.stringify(jt) ? "tJ" : `now ${xt(jt)}`;
      Ut(`load (${Dt.C?"wasm":"js"}, os ${(0,Qt.getOperatingSystem)()}): stored loss ${xt(tt)}; ${dt}; cause kept apart ${function(tt,jt){if(null===tt||void 0===tt)return"none";const{reason:bt,at:dt}="object"===typeof tt?tt:{},qt="number"===typeof dt?`
        set $ {
          ((jt - dt) / rt.n).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof bt ? Bt(bt, it.c) : "no reason"
        }, $ {
          qt
        }
        `}((0,nt.f)(),Date.now())}; unreported ${function(tt,jt){if(null===tt||void 0===tt||"object"!==typeof tt)return"none";const bt=tt;return jt.map((tt=>`${tt} ${"number"===typeof bt[tt]?bt[tt]:0}`)).join(", ")}(bt,Tt.g)}; webgpu_loss_page ${Tt.H}`), Ut(`load: ${Nt(Gt())}; pack expected ${(0,Wt.g)(Qt.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Pt(tt) {
      st = tt, Ut(function(tt, jt, bt) {
        const dt = tt.setting ? "the setting is on" : (0, Rt.d)(tt.packActive, tt.defaultOffForPacks) ? "the pack forces it" : tt.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Yt(tt.useWebGpu)} (${dt}); ${vt(jt)}; webgpu fallback ${null!==bt&&void 0!==bt?bt:"unset"}`
      }(tt, (0, Kt.k)(), (0, Qt.getWebGpuFallbackReason)()))
    }

    function ut(tt) {
      mt = tt, Ut(St(tt))
    }
    async function gt(tt, jt, dt, qt) {
      const Kt = ++et,
        Wt = await async function(tt) {
          var jt, dt;
          const [{
            shaderPackPage: qt,
            harnessShaderPackMode: Kt
          }, {
            getShaderPackPolicy: Wt
          }, {
            packRunsIn: Dt
          }] = await Promise.all([bt.e(138).then((() => bt(40710))), bt.e(108).then((() => bt(45255))), bt.e(162).then((() => bt(45260)))]), Qt = await qt.load();
          if ("none" === Qt.status) return null;
          const Ct = null !== (jt = Kt()) && void 0 !== jt ? jt : Wt(tt),
            Jt = "active" === Qt.status ? Qt.pack.variants : Qt.variants,
            Vt = Dt(Jt, Ct);
          return {
            text: `${"active"===Qt.status?Mt(Qt.pack.name,"active",Jt.length):Mt(null,`blocked (${Qt.messageKey})`,null!==(dt=null===Jt||void 0===Jt?void 0:Jt.length)&&void 0!==dt?dt:null)}; game policy ${Ct}, runs in it ${Vt?"yes":"no"}`,
            runs: Vt
          }
        }(tt);
      if (null === Wt) return void(ct.noPack() && Ut(`join ${Kt}: no shader pack on this page (further joins without one not logged)`));
      const Dt = ct.join();
      if ("none" === Dt) return;
      if ("cap" === Dt) return void Ut(`join ${Kt}: further joins not logged`);
      const Qt = function(tt) {
          switch (tt.status) {
            case "ok":
              return void 0 === tt.couldntRun ? "joined" : `joined without the pack: ${tt.couldntRun}`;
            case "Gt":
              return "Gt";
            case "failed":
              return `failed: ${tt.messageKey}`
          }
        }(jt),
        Ct = ("ok" === jt.status ? jt.couldntRun : "failed" === jt.status ? jt.messageKey : void 0) === Ht ? `; cause: ${qt()}` : "";
      "outcome" !== Dt ? (Ut(`join ${Kt}: ${Wt.text}`), Wt.runs && (Ut(`join ${Kt}: needs WebGPU; ${dt()}`), Ut(`join ${Kt}: ${Nt(Gt())}`)), Ut(`join ${Kt}: ${Qt}${Ct}`)) : Ut(`join ${Kt}: ${Qt}${Ct}`)
    }

    function Xt(tt, jt, bt) {
      var dt;
      const qt = null !== (dt = null === jt || void 0 === jt ? void 0 : jt.isRunning()) && void 0 !== dt && dt;
      return gt(tt, bt, (() => `Lite runtime ${null===jt?"no":"yes, running "+(qt?"yes":"no")}; ${vt((0,Kt.k)())}`), (() => function(tt, jt, bt, dt) {
        if (null === tt) return "engine choice not seen";
        if (!tt.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (jt.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Rt.d)(tt.packActive, tt.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!jt.lossStopsPack) return (jt.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Ot(bt,dt)}`
      }(st, Gt(), "ios" === (0, Qt.getOperatingSystem)(), ht())))
    }

    function Et(tt, jt, bt) {
      return gt(tt, null !== jt ? {
        status: "failed",
        messageKey: jt
      } : {
        status: "ok",
        couldntRun: null !== bt && void 0 !== bt ? bt : void 0
      }, (() => null === mt ? "pick not seen" : St(mt)), (() => function(tt, jt, bt, dt) {
        var qt, Kt, Wt, Dt;
        return null === tt ? "pick not seen" : "off_after_loss" === tt.reason ? `off after a loss, ${"pack"===tt.source?Ot(bt,dt):`from ${null!==(Dt=tt.source)&&void 0!==Dt?Dt:"none"}`}` : "not_requested" === tt.reason ? `not requested, from ${null!==(Wt=tt.source)&&void 0!==Wt?Wt:"none"} (setting ${jt.setting?"on":"off"})` : `${null!==(qt=tt.reason)&&void 0!==qt?qt:"none"}, from ${null!==(Kt=tt.source)&&void 0!==Kt?Kt:"none"}`
      }(mt, Gt(), "ios" === (0, Qt.getOperatingSystem)(), ht())))
    }

    function Ft(tt, jt, bt) {
      const dt = ct.loss();
      if ("none" === dt) return;
      if ("cap" === dt) return void Ut("further losses not logged");
      const qt = Gt();
      Ut(function(tt, jt, bt, dt) {
        return `loss (${tt}): ${jt}${null===bt?"":` ${Bt(bt,lt)}`}; ${dt}`
      }(tt, jt, bt, `stored ${xt((0,Tt.v)().now)}; holds ${qt.lossHolds?"yes":"no"}, stops packs ${qt.lossStopsPack?"yes":"no"}`))
    }
  },
  35372: (tt, jt, bt) => {
    function dt(tt, jt) {
      return tt && !jt
    }
    bt.d(jt, {
      d: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);