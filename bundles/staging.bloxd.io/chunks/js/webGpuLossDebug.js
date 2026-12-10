export const id = 90;
export const ids = [90];
export const modules = {
  40280: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      noteJsEngine: () => Ls,
      noteJsJoin: () => Ys,
      noteWasmJoin: () => as,
      noteWasmPick: () => ps,
      noteWebGpuLoss: () => fs,
      startWebGpuLossDebug: () => Vs
    });
    var us = Gs(405),
      ns = Gs(22),
      cs = Gs(5135),
      Es = Gs(5177),
      Ks = Gs(987),
      bs = Gs(100),
      os = Gs(110),
      Zs = Gs(5137),
      Us = Gs(41),
      Ps = Gs(752),
      xs = Gs(943),
      qs = Gs(950),
      ks = Gs(974),
      Qs = Gs(2745),
      Ms = Gs(418),
      ls = Gs(961),
      Cs = Gs(37202);
    const ms = 40,
      gs = 160;

    function rs(ss, ws) {
      return `"${(ss.length>ws?`${ss.slice(0,ws)}...`:ss).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Ds(ss) {
      return ss ? "yes" : "no"
    }

    function ys(ss) {
      var ws;
      const Gs = ss.storedRenderer;
      return [`loss holds ${Ds(ss.lossHolds)}`, `stops packs ${Ds(ss.lossStopsPack)}`, `any loss ${Ds(ss.anyLoss)}`, `old intel ${Ds(ss.oldIntelDriver)}`, `few wasm memories ${Ds(ss.fewWasmMemories)}`, `default off for packs ${Ds(ss.defaultOffForPacks)}`, `default off reason ${null!==(ws=ss.defaultOffReason)&&void 0!==ws?ws:"none"}`, `setting ${ss.setting?"on":"off"} (stored ${null===ss.settingStored?"unset":ss.settingStored?"on":"off"})`, `renderer url ${null===ss.urlRenderer?"none":rs(ss.urlRenderer,12)}, stored ${null===Gs||void 0===Gs?"none":rs(String(Gs),12)}`].join(", ")
    }

    function Fs(ss) {
      if (null === ss) return "no renderer settled";
      const {
        requested: ws,
        choice: Gs,
        source: us,
        fallbackReason: ns
      } = ss;
      return `renderer requested ${ws}, runs ${Gs}, from ${us}${null===ns?"":`, fell back: ${rs(ns,80)}`}`
    }

    function zs(ss, ws) {
      return ss ? `stopping packs: iOS, ${null!==ws&&void 0!==ws?ws:1} losses in a row within a day` : "stopping packs"
    }

    function Os(ss) {
      var ws, Gs, us;
      return `pick (wasm): backend ${null!==(ws=ss.backend)&&void 0!==ws?ws:"none"}, webgpu fallback ${null!==(Gs=ss.reason)&&void 0!==Gs?Gs:"none"}, from ${null!==(us=ss.source)&&void 0!==us?us:"none"}, storage pull breaks ${Ds(ss.storagePullBreaks)}; packs run ${Ds("webgpu"===ss.backend)}, else ${ss.noWebGpu}`
    }

    function Is(ss, ws, Gs) {
      return `pack ${null===ss?"(name not read)":rs(ss,ms)} ${ws}${null===Gs?"":`, ${Gs} variants`}`
    }
    const es = "shaderPack:failedWebGpuOff",
      Bs = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const ss = !this.noPackSaid;
          return this.noPackSaid = !0, ss
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Hs = null,
      Ts = null,
      hs = 0;

    function Ss(ss) {
      (0, Qs.l)("webgpuloss", ss)
    }

    function ts() {
      return {
        lossHolds: (0, qs.y)(),
        lossStopsPack: (0, qs.F)(),
        anyLoss: (0, qs.j)(),
        oldIntelDriver: !0 === Us.f.getItem(Ps.X),
        fewWasmMemories: (0, xs.h)(),
        defaultOffForPacks: ns.e.isWebGpuDefaultOff(),
        defaultOffReason: ns.e.webGpuDefaultOffReason(),
        settingStored: Us.f.getItem(us.kc),
        setting: ns.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: os.currentUrl.getSearchParam(Zs.b),
        storedRenderer: Us.f.getItem(Zs.f)
      }
    }

    function Rs(ss) {
      return function(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ss || void 0 === ss) return "none";
        if ("object" !== typeof ss) return `unreadable (${typeof ss})`;
        const ns = ss,
          cs = "number" === typeof ns.at ? ns.at : null,
          Es = ["browser " + (ws ? "this one" : "another"), null === cs ? "no time" : `set ${((Gs-cs)/Ms.j).toFixed(1)} h ago`, `losses ${"number"===typeof ns.losses?ns.losses:"unset (1)"}${null!==cs&&Gs-cs<Ms.g?", the last within a day":""}`, `first page ${"hidden"===ns.firstPage||"visible"===ns.firstPage?ns.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof ns.holdStep?ns.holdStep:"unset (1)"}${us?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== ns.reason || void 0 !== ns.message) {
          const ss = "string" === typeof ns.reason ? rs(ns.reason, ls.b) : "no reason";
          Es.push(`cause ${ss} ${!0===ns.causeSent?"reported":"unreported"}`)
        }
        return Es.join(", ")
      }(ss, function(ss) {
        try {
          return "object" === typeof ss && null !== ss && ss.browser === (0, qs.i)()
        } catch {
          return !1
        }
      }(ss), Date.now(), "ios" === (0, bs.getOperatingSystem)())
    }

    function Ws() {
      const ss = (0, qs.p)().now;
      return "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.losses) ? ss.losses : null
    }

    function Vs() {
      const {
        atLoad: ss,
        now: ws,
        unreported: Gs
      } = (0, qs.p)(), us = JSON.stringify(ss) === JSON.stringify(ws) ? "Uo" : `now ${Rs(ws)}`;
      Ss(`load (${Ks.B?"wasm":"js"}, os ${(0,bs.getOperatingSystem)()}): stored loss ${Rs(ss)}; ${us}; cause kept apart ${function(ss,ws){if(null===ss||void 0===ss)return"none";const{reason:Gs,at:us}="object"===typeof ss?ss:{},ns="number"===typeof us?`
        set $ {
          ((ws - us) / Ms.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Gs ? rs(Gs, ls.b) : "no reason"
        }, $ {
          ns
        }
        `}((0,ks.j)(),Date.now())}; unreported ${function(ss,ws){if(null===ss||void 0===ss||"object"!==typeof ss)return"none";const Gs=ss;return ws.map((ss=>`${ss} ${"number"===typeof Gs[ss]?Gs[ss]:0}`)).join(", ")}(Gs,qs.h)}; webgpu_loss_page ${qs.B}`), Ss(`load: ${ys(ts())}; pack expected ${(0,Es.e)(bs.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Ls(ss) {
      Hs = ss, Ss(function(ss, ws, Gs) {
        const us = ss.setting ? "the setting is on" : (0, Cs.d)(ss.packActive, ss.defaultOffForPacks) ? "the pack forces it" : ss.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Ds(ss.useWebGpu)} (${us}); ${Fs(ws)}; webgpu fallback ${null!==Gs&&void 0!==Gs?Gs:"unset"}`
      }(ss, (0, cs.j)(), (0, bs.getWebGpuFallbackReason)()))
    }

    function ps(ss) {
      Ts = ss, Ss(Os(ss))
    }
    async function vs(ss, ws, us, ns) {
      const cs = ++hs,
        Es = await async function(ss) {
          var ws, us;
          const [{
            shaderPackPage: ns,
            harnessShaderPackMode: cs
          }, {
            getShaderPackPolicy: Es
          }, {
            packRunsIn: Ks
          }] = await Promise.all([Promise.resolve().then((() => Gs(5141))), Gs.e(122).then((() => Gs(55004))), Gs.e(166).then((() => Gs(56983)))]), bs = await ns.load();
          if ("none" === bs.status) return null;
          const os = null !== (ws = cs()) && void 0 !== ws ? ws : Es(ss),
            Zs = "active" === bs.status ? bs.pack.variants : bs.variants,
            Us = Ks(Zs, os);
          return {
            text: `${"active"===bs.status?Is(bs.pack.name,"active",Zs.length):Is(null,`blocked (${bs.messageKey})`,null!==(us=null===Zs||void 0===Zs?void 0:Zs.length)&&void 0!==us?us:null)}; game policy ${os}, runs in it ${Us?"yes":"no"}`,
            runs: Us
          }
        }(ss);
      if (null === Es) return void(Bs.noPack() && Ss(`join ${cs}: no shader pack on this page (further joins without one not logged)`));
      const Ks = Bs.join();
      if ("none" === Ks) return;
      if ("cap" === Ks) return void Ss(`join ${cs}: further joins not logged`);
      const bs = function(ss) {
          switch (ss.status) {
            case "ok":
              return void 0 === ss.couldntRun ? "joined" : `joined without the pack: ${ss.couldntRun}`;
            case "Kc":
              return "Kc";
            case "failed":
              return `failed: ${ss.messageKey}`
          }
        }(ws),
        os = ("ok" === ws.status ? ws.couldntRun : "failed" === ws.status ? ws.messageKey : void 0) === es ? `; cause: ${ns()}` : "";
      "outcome" !== Ks ? (Ss(`join ${cs}: ${Es.text}`), Es.runs && (Ss(`join ${cs}: needs WebGPU; ${us()}`), Ss(`join ${cs}: ${ys(ts())}`)), Ss(`join ${cs}: ${bs}${os}`)) : Ss(`join ${cs}: ${bs}${os}`)
    }

    function Ys(ss, ws, Gs) {
      var us;
      const ns = null !== (us = null === ws || void 0 === ws ? void 0 : ws.isRunning()) && void 0 !== us && us;
      return vs(ss, Gs, (() => `Lite runtime ${null===ws?"no":"yes, running "+(ns?"yes":"no")}; ${Fs((0,cs.j)())}`), (() => function(ss, ws, Gs, us) {
        if (null === ss) return "engine choice not seen";
        if (!ss.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (ws.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Cs.d)(ss.packActive, ss.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!ws.lossStopsPack) return (ws.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${zs(Gs,us)}`
      }(Hs, ts(), "ios" === (0, bs.getOperatingSystem)(), Ws())))
    }

    function as(ss, ws, Gs) {
      return vs(ss, null !== ws ? {
        status: "failed",
        messageKey: ws
      } : {
        status: "ok",
        couldntRun: null !== Gs && void 0 !== Gs ? Gs : void 0
      }, (() => null === Ts ? "pick not seen" : Os(Ts)), (() => function(ss, ws, Gs, us) {
        var ns, cs, Es, Ks;
        return null === ss ? "pick not seen" : "off_after_loss" === ss.reason ? `off after a loss, ${"pack"===ss.source?zs(Gs,us):`from ${null!==(Ks=ss.source)&&void 0!==Ks?Ks:"none"}`}` : "not_requested" === ss.reason ? `not requested, from ${null!==(Es=ss.source)&&void 0!==Es?Es:"none"} (setting ${ws.setting?"on":"off"})` : `${null!==(ns=ss.reason)&&void 0!==ns?ns:"none"}, from ${null!==(cs=ss.source)&&void 0!==cs?cs:"none"}`
      }(Ts, ts(), "ios" === (0, bs.getOperatingSystem)(), Ws())))
    }

    function fs(ss, ws, Gs) {
      const us = Bs.loss();
      if ("none" === us) return;
      if ("cap" === us) return void Ss("further losses not logged");
      const ns = ts();
      Ss(function(ss, ws, Gs, us) {
        return `loss (${ss}): ${ws}${null===Gs?"":` ${rs(Gs,gs)}`}; ${us}`
      }(ss, ws, Gs, `stored ${Rs((0,qs.p)().now)}; holds ${ns.lossHolds?"yes":"no"}, stops packs ${ns.lossStopsPack?"yes":"no"}`))
    }
  },
  37202: (ss, ws, Gs) => {
    function us(ss, ws) {
      return ss && !ws
    }
    Gs.d(ws, {
      d: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);